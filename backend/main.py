import os
import sys
import json

# Ensure backend directory is in sys.path
backend_dir = os.path.dirname(os.path.abspath(__file__))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from fastapi import FastAPI, Depends, Response, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import Any, Optional, Dict, List, Union
from pydantic import BaseModel

try:
    from schemas import UserProfileRequest, ProfileResponse, BodyShapeResult, SkinToneResult, RecommendationItem
except ImportError:
    from backend.schemas import UserProfileRequest, ProfileResponse, BodyShapeResult, SkinToneResult, RecommendationItem

try:
    from core.catalog import load_catalog, filter_catalog
except ImportError:
    from backend.core.catalog import load_catalog, filter_catalog

try:
    from core.shape_calculator import calculate_body_shape, get_shape_description
    from core.skin_tone_classifier import classify_skin_tone, get_skin_tone_description
    from core.rules_engine import get_garment_recommendations
    from core.groq_enricher import get_style_advice
except ImportError:
    from backend.core.shape_calculator import calculate_body_shape, get_shape_description
    from backend.core.skin_tone_classifier import classify_skin_tone, get_skin_tone_description
    from backend.core.rules_engine import get_garment_recommendations
    from backend.core.groq_enricher import get_style_advice

try:
    from db.database import engine, Base, get_db
    from db import crud
    from security import verify_admin_key
except ImportError:
    from backend.db.database import engine, Base, get_db
    from backend.db import crud
    from backend.security import verify_admin_key


CATALOG_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "mock_catalog_cleaned.csv")
CATALOG_DATA = load_catalog(CATALOG_PATH)
app = FastAPI(title="Shop by Shape API", version="1.1.0")

# Auto-create SQLite database tables on startup
@app.on_event("startup")
def startup_event():
    try:
        Base.metadata.create_all(bind=engine)
        print("[DATABASE] SQLite tables initialized successfully.")
    except Exception as e:
        print(f"[DATABASE ERROR] Could not initialize database tables: {e}")

# CORS setup
origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://localhost:8080",
]
extra_origins = os.getenv("ALLOWED_ORIGINS", "")
if extra_origins:
    origins.extend([o.strip() for o in extra_origins.split(",") if o.strip()])

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to Shop by Shape API",
        "version": "1.1.0",
        "anonymous_dataset": "Active (SQLite + Admin Secured)"
    }


class ShapeRequest(BaseModel):
    gender: Optional[str] = "women"
    measurements: Optional[dict] = None
    quiz_data: Optional[dict] = None

class PaletteRequest(BaseModel):
    sun_test_data: Optional[Any] = None

class RecRequest(BaseModel):
    shape: str
    tone: str
    occasion: str = "casual"
    gender: Optional[str] = "women"
    session_id: Optional[str] = None
    measurements: Optional[dict] = None
    quiz_data: Optional[dict] = None
    sun_test_data: Optional[dict] = None
    palette: Optional[list] = None

class InteractionRequest(BaseModel):
    session_id: str
    event_type: str # 'view_results', 'click_buy', 'copy_link', 'click_cut'
    product_id: Optional[str] = None
    product_name: Optional[str] = None
    retailer: Optional[str] = None
    metadata: Optional[dict] = None


@app.post("/api/calculate-shape")
def api_calculate_shape(req: ShapeRequest):
    gender = (req.gender or "women").lower()
    shape = "Trapezoid" if gender == "men" else "Hourglass"
    
    if req.measurements:
        try:
            from schemas import MeasurementInput
            # Handle men chest/bust alias
            m_dict = dict(req.measurements)
            if "chest" in m_dict and "bust" not in m_dict:
                m_dict["bust"] = m_dict["chest"]
            if "hips" in m_dict and "hip" not in m_dict:
                m_dict["hip"] = m_dict["hips"]
            if "high_hip" not in m_dict:
                m_dict["high_hip"] = 0.0
            m = MeasurementInput(**m_dict)
            shape = calculate_body_shape(m, gender=gender)
        except Exception as e:
            print(f"Error calculating shape from measurements: {e}")
    elif req.quiz_data:
        shoulders = str(req.quiz_data.get("shoulders", "")).lower()
        waist = str(req.quiz_data.get("waist", "")).lower()
        torso = str(req.quiz_data.get("torso", "")).lower()
        hips = str(req.quiz_data.get("hips", "")).lower()

        if gender == "men":
            if "round" in torso or "fuller" in waist or "oval" in torso:
                shape = "Oval"
            elif "narrower" in shoulders or "triangle" in shoulders or "wider" in hips:
                shape = "Triangle"
            elif "v-taper" in shoulders or ("broader" in shoulders and ("lean" in waist or "tapered" in waist or "narrow" in waist)):
                shape = "Inverted Triangle"
            elif "equal" in shoulders or "straight" in waist or "uniform" in waist:
                shape = "Rectangle"
            else:
                shape = "Trapezoid"
        else:
            if "broader" in shoulders and "defined" not in waist:
                shape = "Inverted Triangle"
            elif "narrower" in shoulders:
                shape = "Pear (Triangle)"
            elif "defined" in waist:
                shape = "Hourglass"
            else:
                shape = "Rectangle"

    return {
        "shape": shape, 
        "description": get_shape_description(shape, gender=gender),
        "gender": gender
    }


@app.post("/api/get-palette")
def api_get_palette(req: PaletteRequest):
    season = "Summer"
    data_str = str(req.sun_test_data).lower() if req.sun_test_data else ""
    if "always burns" in data_str or ("cool" in data_str and "warm" not in data_str):
        season = "Summer"
    elif "deep" in data_str or "never burns" in data_str:
        season = "Winter"
    elif "tans easily" in data_str or "warm" in data_str:
        season = "Autumn"
    elif "burn" in data_str:
        season = "Summer"
    elif "tan" in data_str:
        season = "Autumn"
        
    palettes = {
        "Summer": ["#A3C1AD", "#F4C2C2", "#B0C4DE", "#FFD700", "#FFB6C1"],
        "Winter": ["#000080", "#FF0000", "#FFFFFF", "#000000", "#FF1493"],
        "Autumn": ["#8B4513", "#D2691E", "#FF8C00", "#556B2F", "#8B0000"],
        "Spring": ["#00FF7F", "#FF69B4", "#00BFFF", "#FFD700", "#FF4500"]
    }
    
    return {
        "season": season,
        "palette": palettes.get(season, palettes["Summer"])
    }


@app.post("/api/recommendations")
def api_recommendations(req: RecRequest, db: Session = Depends(get_db)):
    gender_filter = req.gender if req.gender else "women"
    filtered_items = filter_catalog(CATALOG_DATA, req.shape, gender=gender_filter, tone=req.tone, limit=8)
    if not filtered_items:
        filtered_items = filter_catalog(CATALOG_DATA, req.shape, tone=req.tone, limit=8)

    products = []
    for item in filtered_items:
        raw_price = item.get("price")
        price = None
        if raw_price:
            try:
                price = float(raw_price)
            except (ValueError, TypeError):
                price = None

        raw_url = (item.get("product_url") or "").strip()
        title = item.get("title", "Fashion Item")
        # Ensure a clean direct purchase link
        if raw_url and "example-product" not in raw_url:
            product_url = raw_url
        else:
            product_url = f"https://www.myntra.com/{title.lower().replace(' ', '-')}"

        products.append({
            "id": item.get("product_id", "0"),
            "name": title,
            "category": item.get("category", "Clothing"),
            "image_url": item.get("image_url", ""),
            "match_reason": f"Flattering silhouette curated for {req.shape} body profiles.",
            "product_url": product_url,
            "price": price,
            "source": (item.get("source") or "Myntra").capitalize(),
            "color": item.get("color", ""),
            "undertone": item.get("undertone", ""),
            "detected_hex": item.get("detected_hex", ""),
        })
        
    ai_advice = get_style_advice(req.shape, req.tone, filtered_items)
    style_rules = get_garment_recommendations(req.shape, req.tone, gender=gender_filter)

    # ----------------------------------------------------
    # Store Anonymous Profile in Database (Zero-PII)
    # ----------------------------------------------------
    if req.session_id:
        try:
            prod_ids = [p["id"] for p in products]
            sun_reaction = None
            if req.sun_test_data and isinstance(req.sun_test_data, dict):
                sun_reaction = req.sun_test_data.get("reaction")
            elif req.sun_test_data:
                sun_reaction = str(req.sun_test_data)

            crud.save_anonymous_profile(
                db=db,
                session_id=req.session_id,
                gender=gender_filter,
                calculated_shape=req.shape,
                calculated_season=req.tone,
                measurements=req.measurements,
                quiz_data=req.quiz_data,
                sun_reaction=sun_reaction,
                palette_colors=req.palette,
                recommended_product_ids=prod_ids,
                occasion=req.occasion,
            )

            # Auto-log initial view_results event
            crud.log_interaction(
                db=db,
                session_id=req.session_id,
                event_type="view_results",
                metadata={"product_count": len(products)}
            )
        except Exception as e:
            print(f"[ANONYMOUS DB WARNING] Failed to persist anonymous session: {e}")
    
    return {
        "products": products,
        "recommendations": products,
        "ai_advice": ai_advice,
        "style_rules": style_rules,
        "gender": gender_filter,
        "session_id": req.session_id
    }


# ------------------------------------------------------------------
# Public Anonymous Telemetry / Interaction Endpoint
# ------------------------------------------------------------------
@app.post("/api/dataset/interaction")
def api_log_interaction(req: InteractionRequest, db: Session = Depends(get_db)):
    """Public endpoint for frontend to record anonymous user actions (click buy, copy link, etc.)."""
    try:
        interaction = crud.log_interaction(
            db=db,
            session_id=req.session_id,
            event_type=req.event_type,
            product_id=req.product_id,
            product_name=req.product_name,
            retailer=req.retailer,
            metadata=req.metadata,
        )
        return {"status": "ok", "interaction_id": interaction.id}
    except Exception as e:
        return {"status": "error", "message": str(e)}


# ------------------------------------------------------------------
# Admin Protected Dataset & Analytics Endpoints (Requires ADMIN_API_KEY)
# ------------------------------------------------------------------
@app.get("/api/admin/dataset/stats")
def api_admin_dataset_stats(
    db: Session = Depends(get_db),
    authorized: bool = Depends(verify_admin_key)
):
    """Returns aggregated distribution metrics across shapes, seasons, and user interactions."""
    return crud.get_dataset_stats(db)


@app.get("/api/admin/dataset/export")
def api_admin_dataset_export(
    format: str = "csv",
    db: Session = Depends(get_db),
    authorized: bool = Depends(verify_admin_key)
):
    """
    Exports the complete anonymized dataset as CSV or JSON for analytics/ML.
    Protected by Admin API Key.
    """
    if format.lower() == "json":
        data = crud.export_dataset_json(db)
        return Response(
            content=json.dumps(data, indent=2),
            media_type="application/json",
            headers={"Content-Disposition": "attachment; filename=shop_by_shape_dataset.json"}
        )
    else:
        csv_data = crud.export_dataset_csv(db)
        return Response(
            content=csv_data,
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=shop_by_shape_dataset.csv"}
        )


@app.get("/api/admin/dataset/profiles")
def api_admin_dataset_profiles(
    limit: int = 50,
    offset: int = 0,
    db: Session = Depends(get_db),
    authorized: bool = Depends(verify_admin_key)
):
    """Returns paginated anonymous profiles. Protected by Admin API Key."""
    profiles = crud.get_profiles(db, limit=limit, offset=offset)
    return [
        {
            "id": p.id,
            "session_id": p.session_id,
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "gender": p.gender,
            "assessment_mode": p.assessment_mode,
            "bust_or_chest": p.bust_or_chest,
            "waist": p.waist,
            "hips": p.hips,
            "waist_to_hip_ratio": p.waist_to_hip_ratio,
            "chest_to_waist_ratio": p.chest_to_waist_ratio,
            "calculated_shape": p.calculated_shape,
            "sun_reaction": p.sun_reaction,
            "calculated_season": p.calculated_season,
            "occasion": p.occasion,
        }
        for p in profiles
    ]


@app.get("/api/admin/dataset/interactions")
def api_admin_dataset_interactions(
    limit: int = 100,
    offset: int = 0,
    db: Session = Depends(get_db),
    authorized: bool = Depends(verify_admin_key)
):
    """Returns paginated anonymous interaction events. Protected by Admin API Key."""
    interactions = crud.get_interactions(db, limit=limit, offset=offset)
    return [
        {
            "id": i.id,
            "session_id": i.session_id,
            "timestamp": i.timestamp.isoformat() if i.timestamp else None,
            "event_type": i.event_type,
            "product_id": i.product_id,
            "product_name": i.product_name,
            "retailer": i.retailer,
            "metadata": json.loads(i.metadata_json) if i.metadata_json else None,
        }
        for i in interactions
    ]
