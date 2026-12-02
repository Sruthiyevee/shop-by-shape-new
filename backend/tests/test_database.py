import unittest
import os
import json
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from db.database import Base
from db.models import AnonymousProfile, AnonymousInteraction
from db import crud
from security import verify_admin_key, DEFAULT_ADMIN_KEY
from fastapi import HTTPException

class TestAnonymousDatabase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Use in-memory SQLite database for testing
        cls.engine = create_engine("sqlite:///:memory:", connect_args={"check_same_thread": False})
        cls.Session = sessionmaker(autocommit=False, autoflush=False, bind=cls.engine)
        Base.metadata.create_all(bind=cls.engine)

    def setUp(self):
        self.db = self.Session()

    def tearDown(self):
        self.db.rollback()
        self.db.close()

    def test_save_profile_measurements(self):
        profile = crud.save_anonymous_profile(
            db=self.db,
            session_id="test-session-123",
            gender="women",
            calculated_shape="Hourglass",
            calculated_season="Summer",
            measurements={"bust": 36, "waist": 26, "hips": 36},
            sun_reaction="Burns initially, then tans",
            palette_colors=["#A3C1AD", "#F4C2C2"],
            recommended_product_ids=["101", "102"],
        )
        self.assertIsNotNone(profile.id)
        self.assertEqual(profile.gender, "women")
        self.assertEqual(profile.assessment_mode, "measurements")
        self.assertEqual(profile.calculated_shape, "Hourglass")
        # Check derived WHR: 26 / 36 = ~0.7222
        self.assertAlmostEqual(profile.waist_to_hip_ratio, 0.7222, places=3)
        # Check derived CWR: 36 / 26 = ~1.3846
        self.assertAlmostEqual(profile.chest_to_waist_ratio, 1.3846, places=3)

    def test_save_profile_quiz(self):
        profile = crud.save_anonymous_profile(
            db=self.db,
            session_id="test-session-456",
            gender="men",
            calculated_shape="Trapezoid",
            calculated_season="Autumn",
            quiz_data={"shoulders": "Broad Athletic (V-Taper)", "waist": "Tapered / Lean"},
            sun_reaction="Tans easily, rarely burns",
            palette_colors=["#8B4513", "#D2691E"],
        )
        self.assertIsNotNone(profile.id)
        self.assertEqual(profile.gender, "men")
        self.assertEqual(profile.assessment_mode, "quiz")
        self.assertEqual(profile.calculated_shape, "Trapezoid")
        self.assertIsNone(profile.bust_or_chest)
        self.assertIn("Broad", profile.quiz_shoulders)

    def test_log_interaction(self):
        interaction = crud.log_interaction(
            db=self.db,
            session_id="test-session-123",
            event_type="click_buy",
            product_id="101",
            product_name="Summer Floral Dress",
            retailer="Myntra",
            metadata={"price": 1499},
        )
        self.assertIsNotNone(interaction.id)
        self.assertEqual(interaction.event_type, "click_buy")
        self.assertEqual(interaction.retailer, "Myntra")

    def test_dataset_stats(self):
        stats = crud.get_dataset_stats(self.db)
        self.assertIn("total_profiles", stats)
        self.assertIn("total_interactions", stats)
        self.assertIn("shape_distribution", stats)
        self.assertIn("season_distribution", stats)
        self.assertIn("gender_distribution", stats)

    def test_dataset_exports(self):
        csv_str = crud.export_dataset_csv(self.db)
        self.assertIn("session_id,created_at,gender", csv_str)
        self.assertIn("test-session-123", csv_str)

        json_data = crud.export_dataset_json(self.db)
        self.assertTrue(len(json_data) >= 1)
        self.assertEqual(json_data[0]["session_id"], "test-session-123")

    def test_admin_security_verification(self):
        # Valid key
        self.assertTrue(verify_admin_key(x_admin_key=DEFAULT_ADMIN_KEY))
        self.assertTrue(verify_admin_key(admin_key=DEFAULT_ADMIN_KEY))
        self.assertTrue(verify_admin_key(authorization=f"Bearer {DEFAULT_ADMIN_KEY}"))

        # Invalid key raises HTTPException 401
        with self.assertRaises(HTTPException):
            verify_admin_key(x_admin_key="wrong-secret-key")

        with self.assertRaises(HTTPException):
            verify_admin_key()

if __name__ == "__main__":
    unittest.main()
