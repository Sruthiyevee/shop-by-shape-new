import json
import csv
import io
from typing import Optional, Dict, Any, List
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from .models import AnonymousProfile, AnonymousInteraction

def save_anonymous_profile(
    db: Session,
    session_id: str,
    gender: str,
    calculated_shape: str,
    calculated_season: str,
    measurements: Optional[Dict[str, Any]] = None,
    quiz_data: Optional[Dict[str, Any]] = None,
    sun_reaction: Optional[str] = None,
    palette_colors: Optional[List[str]] = None,
    recommended_product_ids: Optional[List[Any]] = None,
    occasion: str = "casual",
) -> AnonymousProfile:
    """
    Saves or updates an anonymous profile for a session.
    Computes derived body ratio metrics (WHR and CWR) automatically.
    """
    assessment_mode = "measurements" if measurements else "quiz"

    bust_val = None
    waist_val = None
    hips_val = None
    wh_ratio = None
    cw_ratio = None

    if measurements:
        try:
            # Handle aliases: bust or chest, hip or hips
            raw_bust = measurements.get("bust") or measurements.get("chest")
            raw_waist = measurements.get("waist")
            raw_hips = measurements.get("hips") or measurements.get("hip")

            if raw_bust is not None and str(raw_bust).strip() != "":
                bust_val = float(raw_bust)
            if raw_waist is not None and str(raw_waist).strip() != "":
                waist_val = float(raw_waist)
            if raw_hips is not None and str(raw_hips).strip() != "":
                hips_val = float(raw_hips)

            # Calculate derived ratios
            if waist_val and hips_val and hips_val > 0:
                wh_ratio = round(waist_val / hips_val, 4)
            if bust_val and waist_val and waist_val > 0:
                cw_ratio = round(bust_val / waist_val, 4)
        except (ValueError, TypeError):
            pass

    quiz_shoulders = None
    quiz_waist = None
    quiz_torso = None
    if quiz_data:
        quiz_shoulders = str(quiz_data.get("shoulders", ""))[:100] if quiz_data.get("shoulders") else None
        quiz_waist = str(quiz_data.get("waist", ""))[:100] if quiz_data.get("waist") else None
        quiz_torso = str(quiz_data.get("torso", ""))[:100] if quiz_data.get("torso") else None

    palette_str = json.dumps(palette_colors) if palette_colors else None
    products_str = json.dumps(recommended_product_ids) if recommended_product_ids else None

    # Check if session profile exists
    profile = db.query(AnonymousProfile).filter(AnonymousProfile.session_id == session_id).first()
    if profile:
        # Update existing profile
        profile.gender = (gender or "women").lower()
        profile.assessment_mode = assessment_mode
        profile.bust_or_chest = bust_val
        profile.waist = waist_val
        profile.hips = hips_val
        profile.waist_to_hip_ratio = wh_ratio
        profile.chest_to_waist_ratio = cw_ratio
        profile.quiz_shoulders = quiz_shoulders
        profile.quiz_waist = quiz_waist
        profile.quiz_torso = quiz_torso
        profile.calculated_shape = calculated_shape
        profile.sun_reaction = (sun_reaction or profile.sun_reaction)
        profile.calculated_season = calculated_season
        if palette_str:
            profile.palette_colors = palette_str
        if products_str:
            profile.recommended_product_ids = products_str
        profile.occasion = occasion
    else:
        profile = AnonymousProfile(
            session_id=session_id,
            created_at=datetime.utcnow(),
            gender=(gender or "women").lower(),
            assessment_mode=assessment_mode,
            bust_or_chest=bust_val,
            waist=waist_val,
            hips=hips_val,
            waist_to_hip_ratio=wh_ratio,
            chest_to_waist_ratio=cw_ratio,
            quiz_shoulders=quiz_shoulders,
            quiz_waist=quiz_waist,
            quiz_torso=quiz_torso,
            calculated_shape=calculated_shape,
            sun_reaction=sun_reaction,
            calculated_season=calculated_season,
            palette_colors=palette_str,
            recommended_product_ids=products_str,
            occasion=occasion,
        )
        db.add(profile)

    db.commit()
    db.refresh(profile)
    return profile

def log_interaction(
    db: Session,
    session_id: str,
    event_type: str,
    product_id: Optional[str] = None,
    product_name: Optional[str] = None,
    retailer: Optional[str] = None,
    metadata: Optional[Dict[str, Any]] = None,
) -> AnonymousInteraction:
    """Records an anonymous interaction event."""
    interaction = AnonymousInteraction(
        session_id=session_id,
        timestamp=datetime.utcnow(),
        event_type=event_type,
        product_id=str(product_id) if product_id is not None else None,
        product_name=str(product_name)[:200] if product_name else None,
        retailer=str(retailer)[:50] if retailer else None,
        metadata_json=json.dumps(metadata) if metadata else None,
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction

def get_dataset_stats(db: Session) -> Dict[str, Any]:
    """Computes aggregated statistical breakdowns of the dataset."""
    total_profiles = db.query(AnonymousProfile).count()
    total_interactions = db.query(AnonymousInteraction).count()

    # Shape breakdown
    shape_counts = (
        db.query(AnonymousProfile.calculated_shape, func.count(AnonymousProfile.id))
        .group_by(AnonymousProfile.calculated_shape)
        .all()
    )
    shape_dist = {s: count for s, count in shape_counts if s}

    # Season breakdown
    season_counts = (
        db.query(AnonymousProfile.calculated_season, func.count(AnonymousProfile.id))
        .group_by(AnonymousProfile.calculated_season)
        .all()
    )
    season_dist = {s: count for s, count in season_counts if s}

    # Gender breakdown
    gender_counts = (
        db.query(AnonymousProfile.gender, func.count(AnonymousProfile.id))
        .group_by(AnonymousProfile.gender)
        .all()
    )
    gender_dist = {g: count for g, count in gender_counts if g}

    # Assessment mode breakdown
    mode_counts = (
        db.query(AnonymousProfile.assessment_mode, func.count(AnonymousProfile.id))
        .group_by(AnonymousProfile.assessment_mode)
        .all()
    )
    mode_dist = {m: count for m, count in mode_counts if m}

    # Event types breakdown
    event_counts = (
        db.query(AnonymousInteraction.event_type, func.count(AnonymousInteraction.id))
        .group_by(AnonymousInteraction.event_type)
        .all()
    )
    event_dist = {e: count for e, count in event_counts if e}

    # Top clicked retailers
    retailer_counts = (
        db.query(AnonymousInteraction.retailer, func.count(AnonymousInteraction.id))
        .filter(AnonymousInteraction.retailer.isnot(None))
        .group_by(AnonymousInteraction.retailer)
        .order_by(desc(func.count(AnonymousInteraction.id)))
        .limit(5)
        .all()
    )
    top_retailers = {r: count for r, count in retailer_counts if r}

    return {
        "total_profiles": total_profiles,
        "total_interactions": total_interactions,
        "shape_distribution": shape_dist,
        "season_distribution": season_dist,
        "gender_distribution": gender_dist,
        "assessment_mode_distribution": mode_dist,
        "event_type_distribution": event_dist,
        "top_retailers": top_retailers,
    }

def get_profiles(db: Session, limit: int = 50, offset: int = 0) -> List[AnonymousProfile]:
    return (
        db.query(AnonymousProfile)
        .order_by(desc(AnonymousProfile.created_at))
        .offset(offset)
        .limit(limit)
        .all()
    )

def get_interactions(db: Session, limit: int = 100, offset: int = 0) -> List[AnonymousInteraction]:
    return (
        db.query(AnonymousInteraction)
        .order_by(desc(AnonymousInteraction.timestamp))
        .offset(offset)
        .limit(limit)
        .all()
    )

def export_dataset_csv(db: Session) -> str:
    """Exports all anonymous profiles as a clean, standardized CSV string."""
    profiles = db.query(AnonymousProfile).order_by(AnonymousProfile.created_at).all()
    output = io.StringIO()
    writer = csv.writer(output)

    # Header
    writer.writerow([
        "session_id",
        "created_at",
        "gender",
        "assessment_mode",
        "bust_or_chest",
        "waist",
        "hips",
        "waist_to_hip_ratio",
        "chest_to_waist_ratio",
        "quiz_shoulders",
        "quiz_waist",
        "quiz_torso",
        "calculated_shape",
        "sun_reaction",
        "calculated_season",
        "palette_colors_count",
        "recommended_products_count",
        "occasion",
    ])

    for p in profiles:
        palette_len = len(json.loads(p.palette_colors)) if p.palette_colors else 0
        products_len = len(json.loads(p.recommended_product_ids)) if p.recommended_product_ids else 0

        writer.writerow([
            p.session_id,
            p.created_at.isoformat() if p.created_at else "",
            p.gender,
            p.assessment_mode,
            p.bust_or_chest if p.bust_or_chest is not None else "",
            p.waist if p.waist is not None else "",
            p.hips if p.hips is not None else "",
            p.waist_to_hip_ratio if p.waist_to_hip_ratio is not None else "",
            p.chest_to_waist_ratio if p.chest_to_waist_ratio is not None else "",
            p.quiz_shoulders or "",
            p.quiz_waist or "",
            p.quiz_torso or "",
            p.calculated_shape,
            p.sun_reaction or "",
            p.calculated_season,
            palette_len,
            products_len,
            p.occasion,
        ])

    return output.getvalue()

def export_dataset_json(db: Session) -> List[Dict[str, Any]]:
    """Exports all anonymous profiles as a list of dictionaries."""
    profiles = db.query(AnonymousProfile).order_by(AnonymousProfile.created_at).all()
    result = []
    for p in profiles:
        result.append({
            "session_id": p.session_id,
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "gender": p.gender,
            "assessment_mode": p.assessment_mode,
            "bust_or_chest": p.bust_or_chest,
            "waist": p.waist,
            "hips": p.hips,
            "waist_to_hip_ratio": p.waist_to_hip_ratio,
            "chest_to_waist_ratio": p.chest_to_waist_ratio,
            "quiz_shoulders": p.quiz_shoulders,
            "quiz_waist": p.quiz_waist,
            "quiz_torso": p.quiz_torso,
            "calculated_shape": p.calculated_shape,
            "sun_reaction": p.sun_reaction,
            "calculated_season": p.calculated_season,
            "palette_colors": json.loads(p.palette_colors) if p.palette_colors else [],
            "recommended_product_ids": json.loads(p.recommended_product_ids) if p.recommended_product_ids else [],
            "occasion": p.occasion,
        })
    return result
