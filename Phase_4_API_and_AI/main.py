from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import UserProfileRequest, ProfileResponse, BodyShapeResult, SkinToneResult

app = FastAPI(title="Shop by Shape API", version="1.0.0")

# CORS setup
origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://localhost:8080",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Shop by Shape API"}

from .core.shape_calculator import calculate_body_shape, get_shape_description
from .core.skin_tone_classifier import classify_skin_tone, get_skin_tone_description
from .core.rules_engine import get_garment_recommendations

@app.post("/api/profile", response_model=ProfileResponse)
def create_profile(request: UserProfileRequest):
    shape = "Unknown"
    shape_desc = "Please provide measurements."
    if request.measurements:
        shape = calculate_body_shape(request.measurements)
        shape_desc = get_shape_description(shape)
        
    tone = "Unknown"
    tone_desc = "Please complete the quiz."
    if request.quiz_answers:
        tone = classify_skin_tone(request.quiz_answers)
        tone_desc = get_skin_tone_description(tone)
        
    # We can use get_garment_recommendations for future API calls or return it in a modified response if needed.
    # For now, we just pass the classification to the response.
    
    return ProfileResponse(
        body_shape=BodyShapeResult(shape=shape, description=shape_desc),
        skin_tone=SkinToneResult(tone=tone, description=tone_desc),
        recommendations=[] # This will be filled in Phase 3/4
    )
