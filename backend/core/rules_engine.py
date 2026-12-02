import urllib.parse

def get_garment_recommendations(shape: str, tone: str, gender: str = "women") -> dict:
    """
    Returns general style recommendations based on body shape, skin tone, and gender,
    including direct search/purchase links for each recommended style.
    """
    # Shape rules
    shape_rules = {
        # Women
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
        },
        # Men
        "Trapezoid": {
            "best_styles": ["Tailored blazers", "Slim fit casual shirts", "Tapered chinos & trousers", "Classic crew neck t-shirts"],
            "avoid": ["Baggy oversized clothing", "Drop-crotch trousers"]
        },
        "Inverted Triangle (Men)": {
            "best_styles": ["V-neck t-shirts", "Slim fit polo shirts", "Straight-leg denim & trousers", "Unstructured casual jackets"],
            "avoid": ["Heavy shoulder pads", "Horizontal chest stripes", "Skinny jeans"]
        },
        "Rectangle (Men)": {
            "best_styles": ["Layered overshirts & jackets", "Structured blazers", "Horizontal stripes & chest pockets", "Classic fit trousers"],
            "avoid": ["Sleeveless deep tank tops", "Monochrome vertical blocks with no structure"]
        },
        "Triangle (Men)": {
            "best_styles": ["Structured shoulder blazers", "Button-down shirts with chest pockets", "Straight fit dark trousers", "Tailored coats"],
            "avoid": ["Skinny fit tapered trousers", "Clingy polo shirts", "Loud belts drawing focus to waist"]
        },
        "Oval (Men)": {
            "best_styles": ["Vertical pinstripe shirts", "Single-breasted blazers", "Dark solid crew necks", "Straight fit comfortable trousers"],
            "avoid": ["Horizontal stripes", "Tight clingy fabrics", "Heavy double-breasted suits"]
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

    # Normalize shape matching based on gender
    is_men = gender and gender.lower() == "men"
    shape_clean = shape.strip().lower()

    if is_men:
        matched_shape_key = "Trapezoid"
        if "trapezoid" in shape_clean:
            matched_shape_key = "Trapezoid"
        elif "inverted" in shape_clean:
            matched_shape_key = "Inverted Triangle (Men)"
        elif "oval" in shape_clean or "round" in shape_clean:
            matched_shape_key = "Oval (Men)"
        elif "triangle" in shape_clean:
            matched_shape_key = "Triangle (Men)"
        elif "rectangle" in shape_clean:
            matched_shape_key = "Rectangle (Men)"
    else:
        matched_shape_key = "Hourglass"
        if "pear" in shape_clean or ("triangle" in shape_clean and "inverted" not in shape_clean):
            matched_shape_key = "Pear (Triangle)"
        elif "apple" in shape_clean or "oval" in shape_clean:
            matched_shape_key = "Apple"
        elif "inverted" in shape_clean:
            matched_shape_key = "Inverted Triangle"
        elif "rectangle" in shape_clean:
            matched_shape_key = "Rectangle"
        elif "hourglass" in shape_clean:
            matched_shape_key = "Hourglass"

    # Normalize tone/season matching
    tone_clean = tone.strip().lower()
    matched_tone_key = "Cool"
    if any(s in tone_clean for s in ["cool", "summer", "winter"]):
        matched_tone_key = "Cool"
    elif any(s in tone_clean for s in ["warm", "autumn", "spring"]):
        matched_tone_key = "Warm"
    elif "neutral" in tone_clean:
        matched_tone_key = "Neutral"
    
    shape_rec = shape_rules.get(matched_shape_key, {"best_styles": [], "avoid": []})
    tone_rec = tone_rules.get(matched_tone_key, {"best_colors": [], "avoid_colors": []})

    # Build purchase/shopping links for each style suggestion
    style_suggestions = []
    prefix = "men " if is_men else ""
    for style in shape_rec["best_styles"]:
        encoded_query = urllib.parse.quote_plus(f"{prefix}{style}".strip())
        style_suggestions.append({
            "name": style,
            "purchase_url": f"https://www.google.com/search?tbm=shop&q={encoded_query}",
            "store_url": f"https://www.myntra.com/{encoded_query.replace('+', '-')}"
        })
    
    return {
        "styles_to_embrace": shape_rec["best_styles"],
        "style_suggestions": style_suggestions,
        "styles_to_avoid": shape_rec["avoid"],
        "colors_to_embrace": tone_rec["best_colors"],
        "colors_to_avoid": tone_rec["avoid_colors"]
    }

