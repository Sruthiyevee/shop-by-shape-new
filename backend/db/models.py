from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class AnonymousProfile(Base):
    __tablename__ = "anonymous_profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    session_id = Column(String(36), index=True, nullable=False, unique=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Styling category & mode
    gender = Column(String(10), nullable=False) # 'women' or 'men'
    assessment_mode = Column(String(20), nullable=False) # 'quiz' or 'measurements'

    # Measurement data (nullable if visual quiz used)
    bust_or_chest = Column(Float, nullable=True)
    waist = Column(Float, nullable=True)
    hips = Column(Float, nullable=True)
    waist_to_hip_ratio = Column(Float, nullable=True) # WHR = waist / hips
    chest_to_waist_ratio = Column(Float, nullable=True) # CWR = bust / waist

    # Quiz categorical answers (nullable if tape measurements used)
    quiz_shoulders = Column(String(100), nullable=True)
    quiz_waist = Column(String(100), nullable=True)
    quiz_torso = Column(String(100), nullable=True)

    # Calculated outputs
    calculated_shape = Column(String(50), nullable=False)
    sun_reaction = Column(String(200), nullable=True)
    calculated_season = Column(String(30), nullable=False)
    palette_colors = Column(Text, nullable=True) # JSON list of HEX codes
    recommended_product_ids = Column(Text, nullable=True) # JSON list of product IDs
    occasion = Column(String(50), default="casual")

    # Relationship to interaction events
    interactions = relationship(
        "AnonymousInteraction",
        back_populates="profile",
        cascade="all, delete-orphan",
        primaryjoin="foreign(AnonymousInteraction.session_id) == AnonymousProfile.session_id"
    )

class AnonymousInteraction(Base):
    __tablename__ = "anonymous_interactions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    session_id = Column(String(36), index=True, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    # Event types: 'view_results', 'click_buy', 'copy_link', 'click_cut'
    event_type = Column(String(50), nullable=False)
    product_id = Column(String(50), nullable=True)
    product_name = Column(String(200), nullable=True)
    retailer = Column(String(50), nullable=True)
    metadata_json = Column(Text, nullable=True)

    profile = relationship(
        "AnonymousProfile",
        back_populates="interactions",
        primaryjoin="foreign(AnonymousInteraction.session_id) == AnonymousProfile.session_id"
    )
