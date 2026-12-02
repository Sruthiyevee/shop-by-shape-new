try:
    from schemas import QuizAnswers
except ImportError:
    from backend.schemas import QuizAnswers


def classify_skin_tone(answers: QuizAnswers) -> str:
    """
    Classify skin tone based on quiz answers (veins, jewelry, sun reaction).
    """
    score = 0
    
    # Vein color
    veins = answers.vein_color.lower()
    if 'blue' in veins or 'purple' in veins:
        score -= 1 # Cool
    elif 'green' in veins:
        score += 1 # Warm
        
    # Jewelry preference
    jewelry = answers.jewelry_preference.lower()
    if 'silver' in jewelry:
        score -= 1
    elif 'gold' in jewelry:
        score += 1
        
    # Sun reaction
    sun = answers.sun_reaction.lower()
    if 'burn' in sun and 'tan' not in sun:
        score -= 1
    elif 'tan' in sun and 'burn' not in sun:
        score += 1
        
    if score < -1:
        return "Cool"
    elif score > 1:
        return "Warm"
    else:
        return "Neutral"

def get_skin_tone_description(tone: str) -> str:
    descriptions = {
        "Cool": "You have pink, red, or bluish undertones. Silver jewelry looks best on you.",
        "Warm": "You have yellow, peachy, or golden undertones. Gold jewelry enhances your complexion.",
        "Neutral": "You have a mix of warm and cool undertones, making both gold and silver jewelry look great."
    }
    return descriptions.get(tone, "Unknown skin tone.")
