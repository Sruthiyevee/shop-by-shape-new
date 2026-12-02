try:
    from schemas import MeasurementInput
except ImportError:
    from backend.schemas import MeasurementInput


try:
    from schemas import MeasurementInput
except ImportError:
    from backend.schemas import MeasurementInput


def calculate_men_body_shape(chest: float, waist: float, hip: float) -> str:
    """
    Calculate men's body shape based on chest, waist, and hip measurements.
    Shapes: Oval, Triangle, Inverted Triangle, Trapezoid, Rectangle.
    """
    if chest <= 0 or waist <= 0 or hip <= 0:
        return "Trapezoid"
        
    chest_waist_ratio = chest / waist
    hip_chest_ratio = hip / chest

    # Oval: Waist/midsection is the widest measurement
    if waist > chest and waist >= hip:
        return "Oval"
        
    # Triangle: Hips are noticeably wider than chest
    if hip_chest_ratio > 1.05 and waist >= chest * 0.95:
        return "Triangle"
        
    # Inverted Triangle: Significant athletic V-taper
    if chest_waist_ratio >= 1.15 and chest > hip:
        return "Inverted Triangle"
        
    # Trapezoid: Standard athletic proportional build
    if 1.04 <= chest_waist_ratio < 1.15:
        return "Trapezoid"
        
    # Rectangle: Chest, waist, and hips are roughly equal
    return "Rectangle"


def calculate_body_shape(measurements: MeasurementInput, gender: str = "women") -> str:
    """
    Calculate body shape based on measurements and gender.
    Supports both women (Apple, Pear, Inverted Triangle, Hourglass, Rectangle)
    and men (Trapezoid, Inverted Triangle, Rectangle, Triangle, Oval).
    """
    bust = measurements.bust
    waist = measurements.waist
    hip = measurements.hip
    
    if gender and gender.lower() == "men":
        return calculate_men_body_shape(bust, waist, hip)

    # Simple algorithm based on standard body shape definitions
    # Ratios
    bust_hip_ratio = bust / hip if hip > 0 else 1
    hip_bust_ratio = hip / bust if bust > 0 else 1
    waist_bust_ratio = waist / bust if bust > 0 else 1
    waist_hip_ratio = waist / hip if hip > 0 else 1
    
    # Thresholds
    ratio_threshold = 1.05
    waist_threshold = 0.75 # Waist should be 25% smaller than bust/hips for Hourglass
    
    if waist > bust and waist > hip:
        return "Apple"
    elif hip_bust_ratio > ratio_threshold:
        return "Pear (Triangle)"
    elif bust_hip_ratio > ratio_threshold:
        return "Inverted Triangle"
    elif waist_bust_ratio <= waist_threshold and waist_hip_ratio <= waist_threshold:
        return "Hourglass"
    else:
        return "Rectangle"


def get_shape_description(shape: str, gender: str = "women") -> str:
    descriptions = {
        # Women
        "Apple": "Weight is primarily carried in the midsection, with a less defined waist.",
        "Pear (Triangle)": "Hips are significantly broader than the bust and shoulders.",
        "Hourglass": "Bust and hips are roughly equal in size with a well-defined waist.",
        # Men & Shared
        "Inverted Triangle": "Shoulders and chest are broad, tapering significantly to a narrower waist.",
        "Rectangle": "Chest, waist, and hips share a straight, relatively uniform silhouette.",
        "Trapezoid": "Well-proportioned frame with broad shoulders and chest tapering naturally to a trim waist.",
        "Triangle": "Waist and lower torso are broader than the shoulders and upper chest.",
        "Oval": "Fuller torso and midsection with softer shoulder and hip lines."
    }
    return descriptions.get(shape, "A balanced, unique silhouette.")

