import streamlit as st
import streamlit.components.v1 as components
import numpy as np
import faiss
from sentence_transformers import SentenceTransformer
from googletrans import Translator

# 🔹 Google Places API import
from places_api import get_place_photo


# ---------------- PAGE CONFIG ----------------
st.set_page_config(
    page_title="Multilingual Tourism Vector Search",
    layout="centered"
)

# ---------------- LOAD MODEL ----------------
@st.cache_resource
def load_model():
    return SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")

model = load_model()
translator = Translator()

# ---------------- LANGUAGE MAP ----------------
LANGUAGE_MAP = {
    "English": "en-US",
    "Hindi": "hi-IN",
    "Tamil": "ta-IN",
    "Arabic": "ar-SA",
    "Malayalam": "ml-IN",
    "Chinese": "zh-CN"
}

LANG_CODE = {
    "English": "en",
    "Hindi": "hi",
    "Tamil": "ta",
    "Arabic": "ar",
    "Malayalam": "ml",
    "Chinese": "zh-cn"
}

# ---------------- TOURISM DATA ----------------
TOURISM_DATA = [
    {
        "title": "Goa",
        "text": "Goa is famous for beaches, nightlife, water sports, and Portuguese heritage.",
        "link": "https://goa-tourism.com"
    },
    {
        "title": "Kerala",
        "text": "Kerala is known for backwaters, houseboats, ayurveda tourism, and greenery.",
        "link": "https://www.keralatourism.org"
    },
    {
        "title": "Rajasthan",
        "text": "Rajasthan offers desert tourism, forts, palaces, and cultural heritage.",
        "link": "https://www.tourism.rajasthan.gov.in"
    },
    {
        "title": "Tamil Nadu",
        "text": "Tamil Nadu is famous for ancient temples, classical culture, and architecture.",
        "link": "https://www.tamilnadutourism.tn.gov.in"
    },
    {
        "title": "Ladakh",
        "text": "Ladakh is known for monasteries, mountains, and adventure tourism.",
        "link": "https://www.ladakh-tourism.com"
    },
    {
        "title": "Singapore",
        "text": "Singapore is famous for Marina Bay, urban tourism, and modern infrastructure.",
        "link": "https://www.visitsingapore.com"
    },
    {
        "title": "Dubai",
        "text": "Dubai is known for luxury tourism, skyscrapers like Burj Khalifa, desert safaris, and shopping festivals.",
        "link": "https://www.visitdubai.com"
    }
]
INTENT_IMAGE_MAP = {
    "Goa": {
        "beach": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "default": "https://images.unsplash.com/photo-1580674285054-bed31e145f59"
    },
    "Tamil Nadu": {
        "temple": "https://images.unsplash.com/photo-1580655653885-65763b2597d0",
        "default": "https://images.unsplash.com/photo-1603867771174-51b3a6b9f7b3"
    },
    "Rajasthan": {
        "fort": "https://images.unsplash.com/photo-1599661046289-e31897846e41",
        "default": "https://images.unsplash.com/photo-1599661046289-e31897846e41"
    },
    "Ladakh": {
        "mountains": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "default": "https://images.unsplash.com/photo-1548013146-72479768bada"
    },
    "Kerala": {
        "default": "https://images.unsplash.com/photo-1600518464441-9154a4dea21b"
    },
    "Singapore": {
        "city": "https://images.unsplash.com/photo-1508964942454-1a56651d54ac",
        "default": "https://images.unsplash.com/photo-1508964942454-1a56651d54ac"
    },
    "Dubai": {
        "city": "https://images.unsplash.com/photo-1528702748617-c64d49f918af",
        "default": "https://images.unsplash.com/photo-1528702748617-c64d49f918af"
    }
}


# ---------------- STATIC IMAGE FALLBACK ----------------
PLACE_IMAGES = {
    "Goa": "https://images.unsplash.com/photo-1580674285054-bed31e145f59",
    "Kerala": "https://images.unsplash.com/photo-1600518464441-9154a4dea21b",
    "Rajasthan": "https://images.unsplash.com/photo-1599661046289-e31897846e41",
    "Tamil Nadu": "https://images.unsplash.com/photo-1603867771174-51b3a6b9f7b3",
    "Ladakh": "https://images.unsplash.com/photo-1548013146-72479768bada",
    "Singapore": "https://images.unsplash.com/photo-1508964942454-1a56651d54ac",
    "Dubai": "https://images.unsplash.com/photo-1528702748617-c64d49f918af"
}

# ---------------- BUILD FAISS INDEX ----------------
texts = [item["text"] for item in TOURISM_DATA]
embeddings = model.encode(texts)

dimension = embeddings.shape[1]
index = faiss.IndexFlatL2(dimension)
index.add(np.array(embeddings))

# ---------------- TITLE ----------------
st.title("🌍 Multilingual Tourism Vector Search")
st.caption("Multilingual voice-assisted semantic tourism search using NLP + FAISS")

# ---------------- VOICE INPUT ----------------
voice_language = st.selectbox(
    "🎙 Select voice language",
    list(LANGUAGE_MAP.keys())
)

voice_html = f"""
<script>
var recognition;
function startDictation() {{
  recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "{LANGUAGE_MAP[voice_language]}";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = function(event) {{
    document.getElementById("voiceText").value = event.results[0][0].transcript;
  }};
  recognition.start();
}}
</script>

<input id="voiceText" style="width:100%; padding:8px;" placeholder="Speak your tourism query"/>
<br><br>
<button onclick="startDictation()">🎤 Start Voice Input</button>
"""

components.html(voice_html, height=150)
st.info("Copy the voice text above and paste it into the search box below.")

# ---------------- SEARCH INPUT ----------------
query = st.text_input(
    "🔍 Tourism Search Query",
    placeholder="beaches in goa, forts in rajasthan"
)

# ---------------- TRANSLATION ----------------
def translate_text(text, lang):
    if lang == "en":
        return text
    try:
        return translator.translate(text, dest=lang).text
    except:
        return text

# ---------------- INTENT DETECTION ----------------
def detect_intent(query):
    q = query.lower()
    if "beach" in q:
        return "beach"
    if "fort" in q or "palace" in q:
        return "fort"
    if "temple" in q or "mandir" in q:
        return "temple"
    if "mountain" in q or "hill" in q:
        return "mountains"
    if "city" in q or "luxury" in q:
        return "city"
    return "tourist attraction"

# ---------------- SEARCH LOGIC ----------------
if query:
    query_embedding = model.encode([query])
    D, I = index.search(np.array(query_embedding), k=3)

    target_lang = LANG_CODE[voice_language]
    st.markdown("## 📌 Top Results")

    for rank, idx in enumerate(I[0], start=1):
        item = TOURISM_DATA[idx]
        translated_text = translate_text(item["text"], target_lang)

        st.markdown(f"### {rank}. {item['title']}")
        st.write(translated_text)

        intent = detect_intent(query)
        place = item["title"]

        img_url = INTENT_IMAGE_MAP.get(place, {}).get(intent)

        if not img_url:
            img_url = INTENT_IMAGE_MAP.get(place, {}).get("default")

        if not img_url:
            img_url = get_place_photo(f"{place} {intent}")

        if img_url:
            st.image(img_url, use_container_width=True)


        st.link_button("🌐 Official Tourism Website", item["link"])
        st.divider()
