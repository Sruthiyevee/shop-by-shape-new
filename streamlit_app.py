import os
import sys
import json
import uuid
import html
import streamlit as st

# ------------------------------------------------------------------
# 1. Path & Environment Setup (Local .env + Streamlit Cloud Secrets)
# ------------------------------------------------------------------
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from dotenv import load_dotenv
load_dotenv(os.path.join(BACKEND_DIR, ".env"))

# Bridge Streamlit Cloud secrets if present
try:
    for key in ("GROQ_API_KEY", "ADMIN_API_KEY", "DATABASE_URL"):
        if key in st.secrets and not os.getenv(key):
            os.environ[key] = str(st.secrets[key])
except Exception:
    pass

from schemas import MeasurementInput
from core.catalog import load_catalog, filter_catalog
from core.shape_calculator import calculate_body_shape, get_shape_description
from core.rules_engine import get_garment_recommendations
from core.groq_enricher import get_style_advice
from db.database import engine, Base, SessionLocal
from db import crud

DEFAULT_ADMIN_KEY = "shop-by-shape-admin-secret-2026"

# ------------------------------------------------------------------
# 2. Page Config & Neo-Brutalist Pop-Art Styling
# ------------------------------------------------------------------
st.set_page_config(
    page_title="Shop by Shape — AI Personal Stylist",
    page_icon="✨",
    layout="wide",
    initial_sidebar_state="collapsed",
)

NEO_CSS = """
<style>
/* Warm Cream Background & Soft Pastel Glows */
.stApp {
    background-color: #FAF8F3;
    background-image:
        radial-gradient(circle at 8% 18%, rgba(255, 233, 133, 0.35) 0%, transparent 32%),
        radial-gradient(circle at 92% 85%, rgba(255, 179, 198, 0.25) 0%, transparent 34%);
    color: #111111;
}

/* Hide default Streamlit chrome for clean deployment look */
#MainMenu {visibility: hidden;}
footer {visibility: hidden;}
header[data-testid="stHeader"] {
    background: rgba(250, 248, 243, 0.88);
    backdrop-filter: blur(8px);
}

/* Style bordered st.container(border=True) as Neo-Brutalist Card */
[data-testid="stVerticalBlockBorderWrapper"]:has(> div > [data-testid="stVerticalBlock"]) {
    background: #FFFFFF !important;
    border: 2px solid #111111 !important;
    border-radius: 26px !important;
    box-shadow: 6px 6px 0px 0px #111111 !important;
    padding: 24px 28px !important;
}

/* Clean inner forms inside the card (remove default Streamlit form border) */
[data-testid="stForm"] {
    border: none !important;
    padding: 0 !important;
}

/* Neo-Brutalist Tabs */
[data-baseweb="tab-list"] {
    background: #F3F1EB !important;
    border-radius: 999px !important;
    padding: 5px !important;
    border: 1.5px solid rgba(17, 17, 17, 0.14) !important;
    gap: 6px !important;
    justify-content: center !important;
}
[data-baseweb="tab"] {
    border-radius: 999px !important;
    padding: 8px 20px !important;
    font-weight: 700 !important;
    font-size: 13px !important;
    color: #475569 !important;
    border: 2px solid transparent !important;
    background: transparent !important;
}
[data-baseweb="tab"][aria-selected="true"] {
    background: #FFFFFF !important;
    color: #111111 !important;
    font-weight: 900 !important;
    border: 2px solid #111111 !important;
    box-shadow: 2px 2px 0px 0px #111111 !important;
}
[data-baseweb="tab-highlight"],
[data-baseweb="tab-border"] {
    display: none !important;
}

/* Tactile Pill Radio Buttons */
div[role="radiogroup"] {
    gap: 10px !important;
    flex-wrap: wrap !important;
}
div[role="radiogroup"] > label {
    background: #F7F5F0 !important;
    border: 1.5px solid rgba(17, 17, 17, 0.2) !important;
    border-radius: 16px !important;
    padding: 10px 16px !important;
    margin: 0 !important;
    transition: all 0.15s ease !important;
    cursor: pointer !important;
}
div[role="radiogroup"] > label:hover {
    border-color: #111111 !important;
    background: #FAF8F3 !important;
}
div[role="radiogroup"] > label:has(input:checked) {
    background: #FFD83B !important;
    border: 2px solid #111111 !important;
    box-shadow: 3px 3px 0px 0px #111111 !important;
}
div[role="radiogroup"] > label p {
    font-weight: 800 !important;
    color: #111111 !important;
    font-size: 13px !important;
}

/* Yellow Neo-Brutalist Progress Bar */
[data-testid="stProgress"] > div > div {
    background-color: #F3F1EB !important;
    border: 1.5px solid #111111 !important;
    border-radius: 999px !important;
    height: 10px !important;
}
[data-testid="stProgress"] > div > div > div > div {
    background-color: #FFD83B !important;
    border-right: 1.5px solid #111111 !important;
    border-radius: 999px !important;
}

/* Crisp Black-Bordered Inputs */
[data-testid="stNumberInput"] input,
[data-testid="stTextInput"] input {
    border: 2px solid #111111 !important;
    border-radius: 12px !important;
    background-color: #FAF8F3 !important;
    font-weight: 700 !important;
    color: #111111 !important;
}
[data-testid="stNumberInput"] > div > div,
[data-testid="stTextInput"] > div > div {
    border: none !important;
    background: transparent !important;
}

/* Neo-Brutalist Cards */
.neo-card {
    background: #FFFFFF;
    border: 2px solid #111111;
    border-radius: 24px;
    box-shadow: 6px 6px 0px 0px #111111;
    padding: 24px 28px;
    margin-bottom: 20px;
}

.neo-card-sm {
    background: #FAF8F3;
    border: 2px solid #111111;
    border-radius: 18px;
    box-shadow: 3px 3px 0px 0px #111111;
    padding: 16px;
}

.neo-sticker {
    display: inline-block;
    background: #FFD83B;
    border: 2px solid #111111;
    border-radius: 14px;
    padding: 2px 14px;
    box-shadow: 4px 4px 0px 0px #111111;
    transform: rotate(-1.2deg);
    font-weight: 900;
}

.neo-pill-yellow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #FFD83B;
    color: #111111;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 4px 12px;
    font-size: 11px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    box-shadow: 2px 2px 0px 0px #111111;
}

.neo-pill-pink {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #FF4D8D;
    color: #FFFFFF;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 4px 12px;
    font-size: 11px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    box-shadow: 2px 2px 0px 0px #111111;
}

.neo-pill-white {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #FFFFFF;
    color: #111111;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 5px 14px;
    font-size: 11px;
    font-weight: 800;
    box-shadow: 2px 2px 0px 0px #111111;
}

/* Primary Buttons */
div.stButton > button[kind="primary"],
div.stFormSubmitButton > button[kind="primary"] {
    background-color: #FFD83B !important;
    color: #111111 !important;
    border: 2px solid #111111 !important;
    border-radius: 999px !important;
    font-weight: 900 !important;
    box-shadow: 4px 4px 0px 0px #111111 !important;
    padding: 0.65rem 1.4rem !important;
    transition: all 0.15s ease !important;
}
div.stButton > button[kind="primary"]:hover,
div.stFormSubmitButton > button[kind="primary"]:hover {
    background-color: #FACC15 !important;
    box-shadow: 2px 2px 0px 0px #111111 !important;
    transform: translate(2px, 2px) !important;
}

/* Secondary Buttons */
div.stButton > button[kind="secondary"] {
    background-color: #FFFFFF !important;
    color: #111111 !important;
    border: 2px solid #111111 !important;
    border-radius: 999px !important;
    font-weight: 800 !important;
    box-shadow: 2px 2px 0px 0px #111111 !important;
}
div.stButton > button[kind="secondary"]:hover {
    background-color: #FAF8F3 !important;
}

/* Product Card Styling */
.product-card {
    background: #FFFFFF;
    border: 2px solid #111111;
    border-radius: 22px;
    box-shadow: 5px 5px 0px 0px #111111;
    overflow: hidden;
    margin-bottom: 18px;
    display: flex;
    flex-direction: column;
}
.product-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    background: #FAF8F3;
    border-bottom: 2px solid #111111;
    overflow: hidden;
}
.product-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
.badge-cat {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #FFFFFF;
    color: #111111;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 2px 10px;
    font-size: 10px;
    font-weight: 900;
    box-shadow: 1px 1px 0px 0px #111111;
}
.badge-source {
    position: absolute;
    top: 10px;
    right: 10px;
    background: #FF4D8D;
    color: #FFFFFF;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 2px 10px;
    font-size: 10px;
    font-weight: 900;
    box-shadow: 1px 1px 0px 0px #111111;
}
.product-body {
    padding: 14px 16px 16px 16px;
}
.product-title-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 12px;
}
.product-title {
    font-weight: 900;
    font-size: 14px;
    color: #111111;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
.product-price {
    background: #FFD83B;
    border: 1.5px solid #111111;
    border-radius: 8px;
    padding: 2px 8px;
    font-size: 12px;
    font-weight: 900;
    white-space: nowrap;
}
.buy-btn {
    display: block;
    text-align: center;
    background: #FFD83B;
    color: #111111 !important;
    text-decoration: none !important;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 9px 14px;
    font-size: 13px;
    font-weight: 900;
    box-shadow: 3px 3px 0px 0px #111111;
}
.buy-btn:hover {
    background: #FACC15;
}
.cut-pill {
    display: inline-block;
    background: #FFFFFF;
    color: #111111 !important;
    text-decoration: none !important;
    border: 2px solid #111111;
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 800;
    margin: 4px 6px 4px 0;
    box-shadow: 2px 2px 0px 0px #111111;
}
.cut-pill:hover {
    background: #FFD83B;
}
.avoid-pill {
    display: inline-block;
    background: #FFE4EE;
    color: #111111;
    border: 1.5px solid #111111;
    border-radius: 999px;
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 700;
    margin: 3px 5px 3px 0;
}
</style>
"""
st.markdown(NEO_CSS, unsafe_allow_html=True)

# Decorative Pop-Art Stars (hidden on small screens)
st.markdown(
    """
    <svg style="position:fixed;top:92px;left:28px;width:36px;height:36px;color:#FF4D8D;pointer-events:none;z-index:0;filter:drop-shadow(2px 2px 0 #111);" viewBox="0 0 24 24" fill="currentColor" stroke="#111111" stroke-width="1.5">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
    <svg style="position:fixed;top:70px;right:36px;width:82px;height:82px;color:#FFD83B;pointer-events:none;z-index:0;opacity:0.9;" viewBox="0 0 100 100" fill="currentColor" stroke="#111111" stroke-width="4">
        <path d="M50 5 L61 36 L95 36 L68 56 L78 89 L50 69 L22 89 L32 56 L5 36 L39 36 Z" />
    </svg>
    """,
    unsafe_allow_html=True,
)

# ------------------------------------------------------------------
# 3. Cached Data & DB Initialization
# ------------------------------------------------------------------
@st.cache_resource
def init_db():
    Base.metadata.create_all(bind=engine)
    return True

@st.cache_data
def get_catalog_data():
    catalog_path = os.path.join(ROOT_DIR, "mock_catalog_cleaned.csv")
    return load_catalog(catalog_path)

init_db()
CATALOG_DATA = get_catalog_data()

# ------------------------------------------------------------------
# 4. Session State Initialization
# ------------------------------------------------------------------
if "session_id" not in st.session_state:
    st.session_state.session_id = str(uuid.uuid4())
if "page" not in st.session_state:
    # Support ?page=admin direct link
    q_page = st.query_params.get("page", "home")
    st.session_state.page = q_page if q_page in ("home", "guide", "results", "admin") else "home"
if "step" not in st.session_state:
    st.session_state.step = "shape"
if "gender" not in st.session_state:
    st.session_state.gender = "women"
if "shape_data" not in st.session_state:
    st.session_state.shape_data = {}
if "results_data" not in st.session_state:
    st.session_state.results_data = None
if "admin_authed" not in st.session_state:
    st.session_state.admin_authed = False

# ------------------------------------------------------------------
# 5. Helper Functions (Shape, Palette, Recommendations)
# ------------------------------------------------------------------
PALETTES = {
    "Summer": ["#A3C1AD", "#F4C2C2", "#B0C4DE", "#FFD700", "#FFB6C1"],
    "Winter": ["#000080", "#FF0000", "#FFFFFF", "#000000", "#FF1493"],
    "Autumn": ["#8B4513", "#D2691E", "#FF8C00", "#556B2F", "#8B0000"],
    "Spring": ["#00FF7F", "#FF69B4", "#00BFFF", "#FFD700", "#FF4500"],
}

def compute_shape(gender: str, measurements: dict = None, quiz_data: dict = None) -> str:
    g = (gender or "women").lower()
    if measurements:
        m = MeasurementInput(
            bust=float(measurements["bust"]),
            waist=float(measurements["waist"]),
            hip=float(measurements["hips"]),
            high_hip=0.0,
        )
        return calculate_body_shape(m, gender=g)
    if quiz_data:
        shoulders = str(quiz_data.get("shoulders", "")).lower()
        waist = str(quiz_data.get("waist", "")).lower()
        torso = str(quiz_data.get("torso", "")).lower()
        if g == "men":
            if "round" in torso or "fuller" in waist or "oval" in torso:
                return "Oval"
            elif "narrower" in shoulders or "triangle" in shoulders:
                return "Triangle"
            elif "v-taper" in shoulders or ("broader" in shoulders and ("lean" in waist or "tapered" in waist)):
                return "Inverted Triangle"
            elif "equal" in shoulders or "balanced" in shoulders or "straight" in waist:
                return "Rectangle"
            return "Trapezoid"
        else:
            if "broader" in shoulders and "defined" not in waist:
                return "Inverted Triangle"
            elif "narrower" in shoulders:
                return "Pear (Triangle)"
            elif "defined" in waist:
                return "Hourglass"
            return "Rectangle"
    return "Trapezoid" if g == "men" else "Hourglass"

def compute_season(sun_reaction: str) -> str:
    s = (sun_reaction or "").lower()
    if "always burns" in s or ("cool" in s and "warm" not in s):
        return "Summer"
    elif "deep" in s or "never burns" in s:
        return "Winter"
    elif "tans easily" in s or "warm" in s:
        return "Autumn"
    elif "burn" in s:
        return "Summer"
    elif "tan" in s:
        return "Autumn"
    return "Summer"

def generate_and_save_results(sun_reaction: str):
    gender = st.session_state.gender
    shape_data = st.session_state.shape_data
    measurements = shape_data.get("measurements")
    quiz_data = shape_data.get("quiz_data")

    shape = compute_shape(gender, measurements=measurements, quiz_data=quiz_data)
    season = compute_season(sun_reaction)
    palette = PALETTES.get(season, PALETTES["Summer"])

    filtered_items = filter_catalog(CATALOG_DATA, shape, gender=gender, tone=season, limit=8)
    if not filtered_items:
        filtered_items = filter_catalog(CATALOG_DATA, shape, tone=season, limit=8)

    products = []
    for item in filtered_items:
        raw_price = item.get("price")
        try:
            price = float(raw_price) if raw_price else None
        except (ValueError, TypeError):
            price = None
        raw_url = (item.get("product_url") or "").strip()
        title = item.get("title", "Fashion Item")
        product_url = raw_url if (raw_url and "example-product" not in raw_url) else f"https://www.myntra.com/{title.lower().replace(' ', '-')}"
        products.append({
            "id": item.get("product_id", "0"),
            "name": title,
            "category": item.get("category", "Clothing"),
            "image_url": item.get("image_url", ""),
            "product_url": product_url,
            "price": price,
            "source": (item.get("source") or "Myntra").capitalize(),
        })

    ai_advice = get_style_advice(shape, season, filtered_items)
    style_rules = get_garment_recommendations(shape, season, gender=gender)

    # Persist anonymous profile & view_results event to SQLite
    try:
        db = SessionLocal()
        crud.save_anonymous_profile(
            db=db,
            session_id=st.session_state.session_id,
            gender=gender,
            calculated_shape=shape,
            calculated_season=season,
            measurements=measurements,
            quiz_data=quiz_data,
            sun_reaction=sun_reaction,
            palette_colors=palette,
            recommended_product_ids=[p["id"] for p in products],
            occasion="casual",
        )
        crud.log_interaction(
            db=db,
            session_id=st.session_state.session_id,
            event_type="view_results",
            metadata={"product_count": len(products)},
        )
        db.close()
    except Exception as e:
        print(f"[DB WARNING] {e}")

    st.session_state.results_data = {
        "shape": shape,
        "description": get_shape_description(shape, gender=gender),
        "gender": gender,
        "season": season,
        "palette": palette,
        "products": products,
        "ai_advice": ai_advice,
        "style_rules": style_rules,
    }
    st.session_state.page = "results"

# ------------------------------------------------------------------
# 6. Interactive Quick Tour Modal (@st.dialog)
# ------------------------------------------------------------------
@st.dialog("✨ Shop by Shape — Quick Tour", width="large")
def show_walkthrough_dialog():
    tour_step = st.session_state.get("tour_step", 1)
    st.markdown(f"<span class='neo-pill-yellow'>STEP {tour_step} OF 4</span>", unsafe_allow_html=True)
    st.write("")

    if tour_step == 1:
        st.subheader("Welcome to Shop by Shape")
        st.write(
            "**Shop by Shape** uses your unique body proportions and skin undertones to curate "
            "clothing that naturally flatters your silhouette and complexion."
        )
        c1, c2, c3 = st.columns(3)
        with c1:
            st.markdown("<div class='neo-card-sm'><b>📏 Shape Geometry</b><br/><small>Quiz or exact tape measurements</small></div>", unsafe_allow_html=True)
        with c2:
            st.markdown("<div class='neo-card-sm'><b>🎨 Color Science</b><br/><small>4 seasonal undertone palettes</small></div>", unsafe_allow_html=True)
        with c3:
            st.markdown("<div class='neo-card-sm'><b>🛍️ Verified Retail</b><br/><small>Direct Myntra links & INR prices</small></div>", unsafe_allow_html=True)
    elif tour_step == 2:
        st.subheader("Step 1: Discover Your Silhouette")
        st.write("Choose **Women's** or **Men's** styling, then pick:")
        st.markdown("- **Quick Assessment**: 2 visual questions (no measuring tape needed).")
        st.markdown("- **Exact Measurements**: Bust/Chest, Waist, and Hips in inches for tailoring precision.")
    elif tour_step == 3:
        st.subheader("Step 2: Unlock Your Seasonal Palette")
        st.write("One sun-reaction question maps your melanin undertone to **Summer**, **Winter**, **Autumn**, or **Spring**, and ranks garments to match your undertone.")
    else:
        st.subheader("Step 3: AI Stylist & Direct Shopping")
        st.write("Get personalized Groq AI stylist notes, clickable **Shop by Cut** badges, and verified **Myntra** product cards.")

    st.write("")
    col_prev, _, col_next = st.columns([1, 2, 1])
    with col_prev:
        if tour_step > 1:
            if st.button("← Back", key="tour_prev"):
                st.session_state.tour_step = tour_step - 1
                st.rerun()
    with col_next:
        if tour_step < 4:
            if st.button("Next →", type="primary", key="tour_next"):
                st.session_state.tour_step = tour_step + 1
                st.rerun()
        else:
            if st.button("Start Styling!", type="primary", key="tour_done"):
                st.session_state.tour_step = 1
                st.rerun()

# ------------------------------------------------------------------
# 7. Top Navigation Bar
# ------------------------------------------------------------------
nav_c1, nav_c2, nav_c3, nav_c4 = st.columns([3, 2, 2, 2])
with nav_c1:
    st.markdown(
        "<div style='display:flex;align-items:center;gap:8px;padding-top:4px;'>"
        "<span style='font-size:22px;font-weight:900;color:#111;'>✨ Shop</span>"
        "<span style='background:#FFD83B;border:2px solid #111;border-radius:10px;padding:2px 10px;font-weight:900;box-shadow:2px 2px 0 #111;'>by Shape</span>"
        "</div>",
        unsafe_allow_html=True,
    )
with nav_c2:
    if st.button("🏠 Style Assessment", use_container_width=True, key="nav_home"):
        st.session_state.page = "home"
        st.rerun()
with nav_c3:
    if st.button("📖 How It Works", use_container_width=True, key="nav_guide"):
        st.session_state.page = "guide"
        st.rerun()
with nav_c4:
    if st.button("⚡ Quick Tour", type="primary", use_container_width=True, key="nav_tour"):
        st.session_state.tour_step = 1
        show_walkthrough_dialog()

st.markdown("<hr style='border:0;border-top:1px solid rgba(17,17,17,0.12);margin:8px 0 24px 0;'>", unsafe_allow_html=True)

# ------------------------------------------------------------------
# 8. Page Views
# ------------------------------------------------------------------

# ======================= VIEW: HOME / INTAKE ======================
if st.session_state.page == "home":
    st.markdown(
        """
        <div style="text-align:center;max-width:680px;margin:0 auto 28px auto;">
            <div class="neo-pill-white" style="margin-bottom:14px;">
                <span style="width:8px;height:8px;border-radius:50%;background:#FF4D8D;display:inline-block;"></span>
                <span>INTELLIGENT STYLING FOR WOMEN &amp; MEN</span>
            </div>
            <h1 style="font-size:clamp(2rem,4.5vw,3.1rem);font-weight:900;line-height:1.15;color:#111111;margin:8px 0 14px 0;">
                Discover Your <span class="neo-sticker">True Style</span><br/>Profile
            </h1>
            <p style="font-size:15px;color:#475569;font-weight:500;line-height:1.6;">
                Our AI analyzes your unique body shape and skin tone to curate the perfect wardrobe, complete with direct purchase links.
            </p>
        </div>
        """,
        unsafe_allow_html=True,
    )

    _, center_col, _ = st.columns([0.8, 2.6, 0.8])
    with center_col:
        with st.container(border=True):
            if st.session_state.step == "shape":
                st.markdown(
                    "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;'>"
                    "<span class='neo-pill-yellow'>STEP 1 OF 3</span>"
                    "<span class='neo-pill-pink'>AI BODY MATCH</span>"
                    "</div>",
                    unsafe_allow_html=True,
                )
                st.progress(0.33)

                # Gender Selector
                g_choice = st.radio(
                    "Select Styling Profile",
                    ["👩 Women's Styling", "👨 Men's Styling"],
                    horizontal=True,
                    index=0 if st.session_state.gender == "women" else 1,
                    label_visibility="collapsed",
                )
                st.session_state.gender = "men" if "Men" in g_choice else "women"
                is_men = st.session_state.gender == "men"

                tab_quiz, tab_meas = st.tabs(["Quick Assessment", "Exact Measurements"])

                with tab_quiz:
                    st.markdown(f"#### {'Men\'s Silhouette Assessment' if is_men else 'Visual Body Shape Assessment'}")
                    st.caption("Answer two quick questions to determine your body shape visually.")

                    q1_opts = (
                        ["Broad Athletic (V-Taper)", "Balanced / Proportionate", "Narrower than hips"]
                        if is_men
                        else ["Broader", "Equal", "Narrower"]
                    )
                    q2_opts = (
                        ["Tapered / Lean", "Straight with torso", "Fuller / Rounded"]
                        if is_men
                        else ["Yes, very defined", "Somewhat", "Not really"]
                    )

                    with st.form("quiz_form"):
                        shoulders = st.radio(
                            "1. How would you describe your shoulders & chest relative to your hips?" if is_men else "1. How would you describe your shoulders compared to your hips?",
                            q1_opts,
                            horizontal=True,
                        )
                        waist = st.radio(
                            "2. How would you describe your waist and midsection?" if is_men else "2. Is your waist defined?",
                            q2_opts,
                            horizontal=True,
                        )
                        submitted = st.form_submit_button("Continue to Color Assessment →", type="primary", use_container_width=True)
                        if submitted:
                            st.session_state.shape_data = {
                                "quiz_data": {
                                    "shoulders": shoulders,
                                    "waist": waist,
                                    "torso": waist if is_men else "",
                                }
                            }
                            st.session_state.step = "color"
                            st.rerun()

                with tab_meas:
                    st.markdown(f"#### {'Men\'s Tailoring Measurements' if is_men else 'Exact Measurements'}")
                    st.caption("Enter your measurements in inches for maximum shape calculation precision.")
                    with st.form("meas_form"):
                        bust = st.number_input(
                            "Chest Width (inches)" if is_men else "Bust / Chest (inches)",
                            min_value=20.0,
                            max_value=70.0,
                            value=40.0 if is_men else 36.0,
                            step=0.5,
                        )
                        waist_in = st.number_input(
                            "Waist (at natural waistline, inches)" if is_men else "Waist (narrowest point, inches)",
                            min_value=18.0,
                            max_value=70.0,
                            value=34.0 if is_men else 28.0,
                            step=0.5,
                        )
                        hips = st.number_input(
                            "Hips (widest point across seat, inches)" if is_men else "Hips (widest point, inches)",
                            min_value=20.0,
                            max_value=75.0,
                            value=38.0,
                            step=0.5,
                        )
                        submitted_m = st.form_submit_button("Continue to Color Assessment →", type="primary", use_container_width=True)
                        if submitted_m:
                            st.session_state.shape_data = {
                                "measurements": {"bust": bust, "waist": waist_in, "hips": hips}
                            }
                            st.session_state.step = "color"
                            st.rerun()

            else:
                # Step 2: Color Assessment
                st.markdown(
                    "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;'>"
                    "<span class='neo-pill-yellow'>STEP 2 OF 3</span>"
                    "<span class='neo-pill-pink'>COLOR HARMONY</span>"
                    "</div>",
                    unsafe_allow_html=True,
                )
                st.progress(0.66)
                st.markdown("#### Skin Tone Assessment")
                st.caption("Determine your optimal seasonal color palette based on how your skin reacts to the sun.")

                sun_opts = [
                    "Always burns, never tans (Cool undertone)",
                    "Burns initially, then tans (Neutral/Cool undertone)",
                    "Tans easily, rarely burns (Warm undertone)",
                    "Never burns, deeply pigmented (Deep/Warm undertone)",
                ]
                sun_reaction = st.radio(
                    "How does your skin usually react when exposed to the sun without protection?",
                    sun_opts,
                )
                c_back, c_go = st.columns([1, 2])
                with c_back:
                    if st.button("← Back", use_container_width=True):
                        st.session_state.step = "shape"
                        st.rerun()
                with c_go:
                    if st.button("✨ Reveal My Results", type="primary", use_container_width=True):
                        with st.spinner("Analyzing your silhouette, undertone & catalog matches..."):
                            generate_and_save_results(sun_reaction)
                        st.rerun()

            st.markdown(
                "<div style='text-align:center;margin-top:16px;padding-top:14px;border-top:1px solid rgba(17,17,17,0.1);font-size:12px;color:#475569;'>"
                "<span style='display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:#FFD83B;border:1px solid #111;font-weight:900;font-size:11px;margin-right:6px;'>✓</span>"
                "<b>Zero-PII Privacy:</b> Styling evaluations are stored 100% anonymously for dataset research without names, emails, or personal identifiers."
                "</div>",
                unsafe_allow_html=True,
            )

    st.markdown(
        """
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:28px;">
            <span class="neo-pill-white"><span style="width:9px;height:9px;border-radius:50%;background:#FFD83B;border:1px solid #111;display:inline-block;"></span> INSTANT COLOR PALETTE</span>
            <span class="neo-pill-white"><span style="width:9px;height:9px;border-radius:50%;background:#FF4D8D;border:1px solid #111;display:inline-block;"></span> SMART SILHOUETTE FIT</span>
            <span class="neo-pill-white"><span style="width:9px;height:9px;border-radius:50%;background:#2563EB;border:1px solid #111;display:inline-block;"></span> VERIFIED ETHICAL RETAILERS</span>
        </div>
        """,
        unsafe_allow_html=True,
    )

# ======================= VIEW: RESULTS ============================
elif st.session_state.page == "results":
    res = st.session_state.results_data
    if not res:
        st.session_state.page = "home"
        st.rerun()

    is_men = res["gender"] == "men"
    gender_badge = "👨 Men's Styling Profile" if is_men else "👩 Women's Styling Profile"

    # Top Profile Header Card
    st.markdown(
        f"""
        <div class="neo-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
                <span class="neo-pill-yellow">{gender_badge}</span>
                <span class="neo-pill-pink">STEP 3 OF 3 • COMPLETE</span>
            </div>
            <h2 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:900;color:#111;margin:4px 0 8px 0;">
                Your <span class="neo-sticker">{html.escape(res['shape'])}</span> Recommendations
            </h2>
            <p style="font-size:15px;color:#475569;font-weight:500;margin:0;">
                {html.escape(res['description'])} Curated for your <b style="color:#111;text-decoration:underline #FF4D8D 2px;">{html.escape(res['season'])}</b> color profile.
            </p>
        </div>
        """,
        unsafe_allow_html=True,
    )

    if st.button("🔄 Retake Assessment", type="secondary"):
        st.session_state.step = "shape"
        st.session_state.page = "home"
        st.rerun()

    st.write("")

    # Personalized Style Intelligence & Palette
    col_ai, col_pal = st.columns([7, 5], gap="large")
    rules = res.get("style_rules") or {}

    with col_ai:
        cuts_html = "".join(
            f"<a class='cut-pill' href='{html.escape(item['purchase_url'])}' target='_blank'>{html.escape(item['name'])} ↗</a>"
            for item in rules.get("style_suggestions", [])
        )
        avoid_html = "".join(
            f"<span class='avoid-pill'>{html.escape(item)}</span>"
            for item in rules.get("styles_to_avoid", [])
        )
        st.markdown(
            f"""
            <div class="neo-card">
                <h3 style="font-weight:900;margin-top:0;">✨ Personalized Style Intelligence</h3>
                <div class="neo-card-sm" style="margin-bottom:16px;">
                    <div style="font-weight:900;font-size:13px;margin-bottom:6px;">Stylist Note</div>
                    <div style="font-size:14px;color:#334155;line-height:1.55;">{html.escape(res['ai_advice'])}</div>
                </div>
                <div style="margin-bottom:14px;">
                    <div style="font-weight:900;font-size:13px;margin-bottom:6px;">👍 Recommended Silhouettes (Shop by Cut)</div>
                    <div>{cuts_html}</div>
                </div>
                <div>
                    <div style="font-weight:900;font-size:12px;text-transform:uppercase;margin-bottom:6px;">👎 Styles to Avoid</div>
                    <div>{avoid_html}</div>
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    with col_pal:
        swatches_html = "".join(
            f"<div style='text-align:center;'>"
            f"<div style='width:44px;height:44px;border-radius:14px;background:{html.escape(c)};border:2px solid #111;box-shadow:2px 2px 0 #111;margin:0 auto 4px auto;'></div>"
            f"<span style='font-size:10px;font-family:monospace;font-weight:700;'>{html.escape(c)}</span>"
            f"</div>"
            for c in res["palette"]
        )
        best_colors = ", ".join(rules.get("colors_to_embrace", []))
        avoid_colors = ", ".join(rules.get("colors_to_avoid", []))
        st.markdown(
            f"""
            <div class="neo-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <h3 style="font-weight:900;margin:0;">🎨 Palette ({html.escape(res['season'])})</h3>
                    <span class="neo-pill-pink">{html.escape(res['season'])} Harmony</span>
                </div>
                <p style="font-size:12px;color:#475569;margin-bottom:16px;">Shades designed to highlight your skin tone and bring out your natural glow.</p>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:16px;">
                    {swatches_html}
                </div>
                <div style="border-top:1px solid rgba(17,17,17,0.12);padding-top:12px;font-size:12px;color:#334155;">
                    <p style="margin:0 0 6px 0;"><b>Best Colors:</b> {html.escape(best_colors)}</p>
                    <p style="margin:0;"><b>Less Flattering:</b> {html.escape(avoid_colors)}</p>
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # Product Recommendations Grid
    products = res["products"]
    st.markdown(
        f"<div style='display:flex;justify-content:space-between;align-items:center;margin:10px 0 18px 0;'>"
        f"<h3 style='font-weight:900;margin:0;'>Handpicked for You</h3>"
        f"<span class='neo-pill-yellow'>{len(products)} Verified Items</span>"
        f"</div>",
        unsafe_allow_html=True,
    )

    if not products:
        st.info("No matching items found in the catalog for this combination.")
    else:
        cols = st.columns(4, gap="medium")
        for idx, prod in enumerate(products):
            with cols[idx % 4]:
                price_str = f"₹{int(prod['price']):,}" if prod["price"] is not None else ""
                img_url = prod["image_url"] or "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400&h=600"
                st.markdown(
                    f"""
                    <div class="product-card">
                        <div class="product-img-wrap">
                            <img src="{html.escape(img_url)}" alt="{html.escape(prod['name'])}" />
                            <span class="badge-cat">{html.escape(prod['category'])}</span>
                            <span class="badge-source">{html.escape(prod['source'])}</span>
                        </div>
                        <div class="product-body">
                            <div class="product-title-row">
                                <div class="product-title" title="{html.escape(prod['name'])}">{html.escape(prod['name'])}</div>
                                {f"<span class='product-price'>{price_str}</span>" if price_str else ""}
                            </div>
                            <a class="buy-btn" href="{html.escape(prod['product_url'])}" target="_blank">
                                🛍️ Buy on {html.escape(prod['source'])} ↗
                            </a>
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

# ======================= VIEW: HOW IT WORKS =======================
elif st.session_state.page == "guide":
    st.markdown(
        """
        <div style="text-align:center;max-width:700px;margin:0 auto 28px auto;">
            <span class="neo-pill-white">✨ USER WALKTHROUGH &amp; STYLING ENCYCLOPEDIA</span>
            <h1 style="font-size:2.6rem;font-weight:900;margin:12px 0;">
                How <span class="neo-sticker">Shop by Shape</span> Works
            </h1>
            <p style="color:#475569;font-weight:500;">
                Dressing with confidence begins with understanding your natural proportions and coloring.
            </p>
        </div>
        """,
        unsafe_allow_html=True,
    )

    c1, c2, c3 = st.columns(3, gap="medium")
    with c1:
        st.markdown("<div class='neo-card'><span class='neo-pill-yellow'>1</span><h4>Identify Silhouette</h4><p style='font-size:13px;color:#475569;'>Take our 30-second visual quiz or input bust, waist, and hip inches.</p></div>", unsafe_allow_html=True)
    with c2:
        st.markdown("<div class='neo-card'><span class='neo-pill-pink'>2</span><h4>Color Undertone</h4><p style='font-size:13px;color:#475569;'>A single sun-reaction test maps your melanin undertone to 4 seasonal palettes.</p></div>", unsafe_allow_html=True)
    with c3:
        st.markdown("<div class='neo-card'><span class='neo-pill-white'>3</span><h4>Curated Wardrobe</h4><p style='font-size:13px;color:#475569;'>Groq AI crafts custom stylist notes and matches verified Myntra garments.</p></div>", unsafe_allow_html=True)

    with st.expander("👩 Women's Silhouette Archetypes", expanded=True):
        st.markdown("- **Hourglass**: Bust & hips equal with defined waist. *Best:* Wrap dresses, high-waisted trousers, V-necks.")
        st.markdown("- **Pear (Triangle)**: Hips wider than shoulders. *Best:* A-line skirts, boatneck tops, structured shoulders.")
        st.markdown("- **Rectangle**: Uniform width. *Best:* Belted silhouettes, peplum tops, pleated skirts.")
        st.markdown("- **Inverted Triangle**: Broader shoulders than hips. *Best:* V-necks, wide-leg trousers, skater skirts.")

    with st.expander("👨 Men's Silhouette Archetypes", expanded=True):
        st.markdown("- **Trapezoid**: Broad shoulders tapering to proportionate waist. *Best:* Tailored slim suits, polo shirts.")
        st.markdown("- **Inverted Triangle**: Athletic V-taper. *Best:* Slim stretch shirts, unstructured blazers.")
        st.markdown("- **Rectangle**: Straight uniform frame. *Best:* Layered jackets, structured blazers.")
        st.markdown("- **Triangle / Oval**: Fuller lower torso or midsection. *Best:* Structured shoulders, vertical stripes, dark monochrome.")

    if st.button("Start Style Assessment →", type="primary"):
        st.session_state.page = "home"
        st.rerun()

# ======================= VIEW: ADMIN DATASET ======================
elif st.session_state.page == "admin":
    st.markdown(
        "<span class='neo-pill-pink'>ADMIN DATASET &amp; ANALYTICS</span>"
        "<h2 style='font-weight:900;margin-top:8px;'>Style Geometry &amp; Color Dataset</h2>",
        unsafe_allow_html=True,
    )

    if not st.session_state.admin_authed:
        with st.form("admin_login"):
            key_in = st.text_input("Enter Admin API Key", type="password")
            if st.form_submit_button("Unlock Dataset", type="primary"):
                expected = os.getenv("ADMIN_API_KEY", DEFAULT_ADMIN_KEY).strip()
                if key_in.strip() == expected:
                    st.session_state.admin_authed = True
                    st.rerun()
                else:
                    st.error("Invalid Admin API Key.")
    else:
        db = SessionLocal()
        stats = crud.get_dataset_stats(db)
        csv_data = crud.export_dataset_csv(db)
        json_data = json.dumps(crud.export_dataset_json(db), indent=2)
        db.close()

        m1, m2, m3 = st.columns(3)
        m1.metric("Anonymous Profiles", stats["total_profiles"])
        m2.metric("Telemetry Events", stats["total_interactions"])
        m3.metric("Women / Men", f"{stats['gender_distribution'].get('women', 0)} / {stats['gender_distribution'].get('men', 0)}")

        d1, d2, _ = st.columns([1, 1, 2])
        with d1:
            st.download_button("📥 Download CSV", data=csv_data, file_name="shop_by_shape_dataset.csv", mime="text/csv", type="primary")
        with d2:
            st.download_button("📥 Download JSON", data=json_data, file_name="shop_by_shape_dataset.json", mime="application/json")

        st.json(stats)
