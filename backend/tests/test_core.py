import sys
import os
import unittest

backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
root_dir = os.path.dirname(backend_dir)
for p in (backend_dir, root_dir):
    if p not in sys.path:
        sys.path.insert(0, p)

try:
    from backend.core.shape_calculator import calculate_body_shape
    from backend.core.skin_tone_classifier import classify_skin_tone
    from backend.core.catalog import normalize_shape_name, filter_catalog
    from backend.schemas import MeasurementInput, QuizAnswers
except ImportError:
    from core.shape_calculator import calculate_body_shape
    from core.skin_tone_classifier import classify_skin_tone
    from core.catalog import normalize_shape_name, filter_catalog
    from schemas import MeasurementInput, QuizAnswers


class TestShapeCalculator(unittest.TestCase):
    def test_pear_shape(self):
        measurements = MeasurementInput(bust=34, waist=28, high_hip=36, hip=40)
        shape = calculate_body_shape(measurements)
        self.assertEqual(shape, "Pear (Triangle)")

    def test_inverted_triangle_shape(self):
        measurements = MeasurementInput(bust=40, waist=30, high_hip=32, hip=34)
        shape = calculate_body_shape(measurements)
        self.assertEqual(shape, "Inverted Triangle")

    def test_hourglass_shape(self):
        measurements = MeasurementInput(bust=36, waist=26, high_hip=30, hip=36)
        shape = calculate_body_shape(measurements)
        self.assertEqual(shape, "Hourglass")

    def test_apple_shape(self):
        measurements = MeasurementInput(bust=40, waist=42, high_hip=36, hip=38)
        shape = calculate_body_shape(measurements)
        self.assertEqual(shape, "Apple")

    def test_rectangle_shape(self):
        measurements = MeasurementInput(bust=36, waist=32, high_hip=34, hip=36)
        shape = calculate_body_shape(measurements)
        self.assertEqual(shape, "Rectangle")

class TestCatalogFilter(unittest.TestCase):
    def setUp(self):
        self.mock_catalog = [
            {"product_id": "1", "title": "A-line Skirt", "shape_tags": "pear, hourglass", "gender": "women", "category": "bottom"},
            {"product_id": "2", "title": "Boxy Top", "shape_tags": "rectangle, apple", "gender": "women", "category": "top"},
            {"product_id": "3", "title": "Skinny Jeans", "shape_tags": "hourglass", "gender": "women", "category": "bottom"},
        ]

    def test_normalize_shape(self):
        self.assertEqual(normalize_shape_name("Pear (Triangle)"), "pear")
        self.assertEqual(normalize_shape_name("Inverted Triangle"), "inverted_triangle")
        self.assertEqual(normalize_shape_name("Apple"), "apple")
    
    def test_filter_catalog_by_shape(self):
        # Should return only the A-line Skirt for Pear shape
        results = filter_catalog(self.mock_catalog, "Pear (Triangle)")
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["title"], "A-line Skirt")

        # Should return two items for Hourglass shape (Skirt and Jeans)
        results = filter_catalog(self.mock_catalog, "Hourglass")
        self.assertEqual(len(results), 2)

        # Should return nothing for an unmatched shape if not tagged
        results = filter_catalog(self.mock_catalog, "Inverted Triangle")
        self.assertEqual(len(results), 0)

class TestMenShapeCalculator(unittest.TestCase):
    def test_men_trapezoid_shape(self):
        m = MeasurementInput(bust=40, waist=35, high_hip=0, hip=38)
        shape = calculate_body_shape(m, gender="men")
        self.assertEqual(shape, "Trapezoid")

    def test_men_inverted_triangle_shape(self):
        m = MeasurementInput(bust=44, waist=32, high_hip=0, hip=34)
        shape = calculate_body_shape(m, gender="men")
        self.assertEqual(shape, "Inverted Triangle")

    def test_men_oval_shape(self):
        m = MeasurementInput(bust=38, waist=42, high_hip=0, hip=39)
        shape = calculate_body_shape(m, gender="men")
        self.assertEqual(shape, "Oval")

    def test_men_triangle_shape(self):
        m = MeasurementInput(bust=36, waist=36, high_hip=0, hip=41)
        shape = calculate_body_shape(m, gender="men")
        self.assertEqual(shape, "Triangle")

    def test_men_rectangle_shape(self):
        m = MeasurementInput(bust=38, waist=38, high_hip=0, hip=38)
        shape = calculate_body_shape(m, gender="men")
        self.assertEqual(shape, "Rectangle")

class TestRulesEngine(unittest.TestCase):
    def test_rules_engine_purchase_links(self):
        try:
            from backend.core.rules_engine import get_garment_recommendations
        except ImportError:
            from core.rules_engine import get_garment_recommendations

        res = get_garment_recommendations("Hourglass", "Summer", gender="women")
        self.assertIn("style_suggestions", res)
        self.assertTrue(len(res["style_suggestions"]) > 0)
        first_suggestion = res["style_suggestions"][0]
        self.assertIn("purchase_url", first_suggestion)
        self.assertTrue(first_suggestion["purchase_url"].startswith("http"))

    def test_men_rules_engine(self):
        try:
            from backend.core.rules_engine import get_garment_recommendations
        except ImportError:
            from core.rules_engine import get_garment_recommendations

        res = get_garment_recommendations("Trapezoid", "Cool", gender="men")
        self.assertIn("style_suggestions", res)
        self.assertTrue(len(res["style_suggestions"]) > 0)
        first_suggestion = res["style_suggestions"][0]
        self.assertIn("purchase_url", first_suggestion)
        self.assertTrue(first_suggestion["purchase_url"].startswith("http"))
        self.assertIn("Tailored blazers", res["styles_to_embrace"])

if __name__ == "__main__":
    unittest.main()


