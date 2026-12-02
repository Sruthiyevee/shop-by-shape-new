import csv
import os


def load_catalog(filepath: str) -> list[dict]:
    """
    Loads the CSV catalog into a list of dictionaries.
    """
    catalog = []
    if not os.path.exists(filepath):
        print(f"Warning: Catalog file not found at {filepath}")
        return catalog

    with open(filepath, mode="r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            catalog.append(row)

    return catalog


def normalize_shape_name(shape: str, gender: str = None) -> str:
    """
    Normalizes the shape string to match the CSV tags for both women and men.
    Examples:
      Women: "Pear (Triangle)" -> "pear", "Inverted Triangle" -> "inverted_triangle", "Apple" -> "apple"
      Men: "Trapezoid" -> "trapezoid", "Oval" -> "oval", "Triangle" -> "triangle", "Rectangle" -> "rectangle"
    """
    shape = shape.lower().strip()
    is_men = gender and gender.lower() == "men"

    if "trapezoid" in shape:
        return "trapezoid"
    if "oval" in shape:
        return "oval"
    if "inverted" in shape:
        return "inverted_triangle"
    if "rectangle" in shape:
        return "rectangle"
    if is_men:
        if "triangle" in shape:
            return "triangle"
    if "pear" in shape:
        return "pear"
    if "triangle" in shape:
        return "triangle" if is_men else "pear"
    if "apple" in shape:
        return "apple"
    if "hourglass" in shape:
        return "hourglass"

    return shape.replace(" ", "_")


def map_tone_to_undertone_and_season(tone: str) -> tuple[str, str]:
    """
    Maps a tone or season string (e.g. 'Summer', 'Winter', 'Autumn', 'Spring', 'Cool', 'Warm')
    to (undertone, season).
    """
    t = (tone or "").strip().lower()
    if "summer" in t:
        return ("cool", "summer")
    if "winter" in t:
        return ("cool", "winter")
    if "autumn" in t:
        return ("warm", "autumn")
    if "spring" in t:
        return ("warm", "spring")
    if "cool" in t:
        return ("cool", "")
    if "warm" in t:
        return ("warm", "")
    if "neutral" in t:
        return ("neutral", "")
    return ("", "")


def _score_tone_match(item: dict, target_undertone: str, target_season: str) -> int:
    """
    Scores how well a garment's extracted image color matches the user's undertone and season.
      3 = Exact season match (e.g. 'summer' in season_tags)
      2 = Undertone match (e.g. 'cool' == item['undertone'])
      1 = Neutral versatile garment
      0 = Mismatch
    """
    item_undertone = (item.get("undertone") or "").strip().lower()
    item_seasons = [s.strip().lower() for s in (item.get("season_tags") or "").split(",") if s.strip()]

    if target_season and target_season in item_seasons:
        return 3
    if target_undertone and item_undertone == target_undertone:
        return 2
    if item_undertone == "neutral" or target_undertone == "neutral":
        return 1
    return 0


def filter_catalog(
    catalog: list[dict],
    shape: str,
    gender: str = None,
    category: str = None,
    tone: str = None,
    limit: int = 10,
) -> list[dict]:
    """
    Filters the catalog based on shape, gender, category, and undertone/season.
    Prioritizes items whose extracted image color matches the user's undertone and season.
    """
    normalized_shape = normalize_shape_name(shape, gender)

    candidates = []
    for item in catalog:
        # Check gender
        if gender and item.get("gender", "").lower() != gender.lower():
            continue

        # Check shape tags
        shape_tags = [tag.strip().lower() for tag in item.get("shape_tags", "").split(",")]
        if normalized_shape not in shape_tags and "all" not in shape_tags:
            continue

        # Check category
        if category and item.get("category", "").lower() != category.lower():
            continue

        candidates.append(item)

    if not tone:
        return candidates[:limit]

    target_undertone, target_season = map_tone_to_undertone_and_season(tone)
    if not target_undertone and not target_season:
        return candidates[:limit]

    # Sort by tone/undertone score descending (Python sort is stable, keeping original order for ties)
    scored = sorted(
        candidates,
        key=lambda item: _score_tone_match(item, target_undertone, target_season),
        reverse=True,
    )

    return scored[:limit]
