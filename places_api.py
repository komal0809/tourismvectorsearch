import requests
import os

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

def get_place_photo(place_name, max_width=800):
    if not GOOGLE_API_KEY:
        return None

    search_url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
    params = {
        "query": place_name,
        "key": GOOGLE_API_KEY
    }

    response = requests.get(search_url, params=params)
    data = response.json()

    if "results" not in data or len(data["results"]) == 0:
        return None

    photos = data["results"][0].get("photos")
    if not photos:
        return None

    photo_ref = photos[0]["photo_reference"]

    photo_url = (
        "https://maps.googleapis.com/maps/api/place/photo"
        f"?maxwidth={max_width}"
        f"&photo_reference={photo_ref}"
        f"&key={GOOGLE_API_KEY}"
    )

    return photo_url

