from pydantic import BaseModel
from typing import List, Optional

class MeasurementInput(BaseModel):
    bust: float
    waist: float
    high_hip: float
    hip: float

class QuizAnswers(BaseModel):
    vein_color: str
    jewelry_preference: str
    sun_reaction: str

class UserProfileRequest(BaseModel):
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

class ProfileResponse(BaseModel):
    body_shape: BodyShapeResult
    skin_tone: SkinToneResult
    recommendations: List[RecommendationItem] = []
