from ..schemas import MeasurementInput

def calculate_body_shape(measurements: MeasurementInput) -> str:
    """
    Calculate body shape based on bust, waist, high_hip, and hip measurements.
    """
    bust = measurements.bust
    waist = measurements.waist
    hip = measurements.hip
    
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

def get_shape_description(shape: str) -> str:
    descriptions = {
        "Apple": "Weight is primarily carried in the midsection, with a less defined waist.",
        "Pear (Triangle)": "Hips are significantly broader than the bust and shoulders.",
        "Inverted Triangle": "Shoulders and bust are broader than the hips.",
        "Hourglass": "Bust and hips are roughly equal in size with a well-defined waist.",
        "Rectangle": "Bust, waist, and hips have uniform measurements."
    }
    return descriptions.get(shape, "Unknown body shape.")
