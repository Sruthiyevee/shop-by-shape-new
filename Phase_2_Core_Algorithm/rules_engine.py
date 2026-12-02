def get_garment_recommendations(shape: str, tone: str) -> dict:
    """
    Returns general style recommendations based on body shape and skin tone.
    """
    # Shape rules
    shape_rules = {
        "Apple": {
            "best_styles": ["Empire waist lines", "A-line silhouettes", "Deep V-necks", "Flowy tunics"],
            "avoid": ["Clingy fabrics", "High necklines", "Belts on the waist"]
        },
        "Pear (Triangle)": {
            "best_styles": ["Boat necklines", "Puff sleeves", "A-line skirts", "Darker colors on bottom"],
            "avoid": ["Details on the hips", "Skinny jeans", "Light colored bottoms"]
        },
        "Inverted Triangle": {
            "best_styles": ["V-necks", "Wrap dresses", "Wide leg trousers", "Lighter colors on bottom"],
            "avoid": ["Boat necklines", "Shoulder pads", "Skinny jeans"]
        },
        "Hourglass": {
            "best_styles": ["Wrap dresses", "High-waisted trousers", "Fitted silhouettes", "V-necks"],
            "avoid": ["Boxy shapes", "Oversized clothing", "Empire waists"]
        },
        "Rectangle": {
            "best_styles": ["Scoop necklines", "Belts to create a waist", "Peplum tops", "A-line skirts"],
            "avoid": ["Boxy clothing", "Square necklines"]
        }
    }
    
    # Tone rules
    tone_rules = {
        "Cool": {
            "best_colors": ["Jewel tones (emerald, sapphire)", "Pastels (ice blue, lavender)", "Pure white", "Navy"],
            "avoid_colors": ["Orange", "Mustard yellow", "Earth tones"]
        },
        "Warm": {
            "best_colors": ["Earthy tones (olive, burnt orange)", "Warm reds", "Mustard yellow", "Cream/Off-white"],
            "avoid_colors": ["Icy blues", "Jewel tones", "Stark white"]
        },
        "Neutral": {
            "best_colors": ["Soft rose", "Jade green", "Taupe", "Muted colors"],
            "avoid_colors": ["Overly bright/neon colors"]
        }
    }
    
    shape_rec = shape_rules.get(shape, {"best_styles": [], "avoid": []})
    tone_rec = tone_rules.get(tone, {"best_colors": [], "avoid_colors": []})
    
    return {
        "styles_to_embrace": shape_rec["best_styles"],
        "styles_to_avoid": shape_rec["avoid"],
        "colors_to_embrace": tone_rec["best_colors"],
        "colors_to_avoid": tone_rec["avoid_colors"]
    }
