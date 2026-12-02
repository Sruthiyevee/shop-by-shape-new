from pydantic import BaseModel
from typing import List, Optional

class MeasurementInput(BaseModel):
    bust: float # chest for men, bust for women
    waist: float
    hip: float
    high_hip: Optional[float] = 0.0

class QuizAnswers(BaseModel):
    vein_color: str
    jewelry_preference: str
    sun_reaction: str

class UserProfileRequest(BaseModel):
    gender: Optional[str] = "women"
    measurements: Optional[MeasurementInput] = None
    quiz_answers: Optional[QuizAnswers] = None

class BodyShapeResult(BaseModel):
    shape: str
    description: str

class SkinToneResult(BaseModel):
    tone: str
    description: str

class RecommendationItem(BaseModel):
    id: str
    name: str
    category: str
    image_url: str
    match_reason: str
    product_url: Optional[str] = None
    price: Optional[float] = None
    source: Optional[str] = None
    color: Optional[str] = None

class ProfileResponse(BaseModel):
    body_shape: BodyShapeResult
    skin_tone: SkinToneResult
    recommendations: List[RecommendationItem] = []
    ai_advice: Optional[str] = None
    style_rules: Optional[dict] = None

