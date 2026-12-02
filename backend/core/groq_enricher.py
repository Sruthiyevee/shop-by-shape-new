import os
import requests

def get_style_advice(shape: str, tone: str, items: list[dict]) -> str:
    """
    Calls the Groq API to generate personalized styling advice based on shape, tone, and recommended items.
    """
    api_key = os.getenv("GROQ_API_KEY")
    
    item_names = [item.get("title", "") for item in items]
    items_str = ", ".join(item_names) if item_names else "no specific items"
    
    prompt = f"I am a personal stylist. My client has a {shape} body shape and a {tone} skin tone. " \
             f"I am recommending these items: {items_str}. " \
             f"In 2 short, encouraging sentences, tell the client why these items will flatter their body shape and skin tone."
             
    if not api_key:
        return f"Since you have a {shape} shape and {tone} skin tone, these items will look amazing on you by complementing your natural silhouette and coloring. Enjoy your new look!"
        
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": "llama3-8b-8192",
        "messages": [
            {"role": "system", "content": "You are a helpful and expert personal fashion stylist."},
            {"role": "user", "content": prompt}
        ],
        "max_tokens": 100,
        "temperature": 0.7
    }
    
    try:
        response = requests.post(url, headers=headers, json=payload, timeout=5)
        if response.status_code == 200:
            data = response.json()
            return data["choices"][0]["message"]["content"].strip()
        else:
            print(f"Groq API Error: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Failed to connect to Groq: {e}")
        
    # Fallback response
    return f"These items are perfect for your {shape} figure and {tone} skin tone. They balance your proportions beautifully!"
