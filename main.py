import os
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

# Load model
print("Loading model...")
model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
print("Model loaded!")

# Destination-wise documents
documents = {
    "goa.txt": "Goa is famous for beaches, nightlife, water sports, and Portuguese heritage.",
    "kerala.txt": "Kerala is known for backwaters, houseboats, ayurveda tourism, and greenery.",
    "rajasthan.txt": "Rajasthan offers desert tourism, forts, palaces, and cultural heritage.",
    "tamilnadu.txt": "Tamil Nadu is known for temples, Dravidian architecture, and pilgrimage tourism.",
    "ladakh.txt": "Ladakh attracts tourists with mountains, monasteries, and adventure tourism.",
    "dubai.txt": "Dubai is known for luxury tourism, skyscrapers, shopping, and desert safaris.",
    "singapore.txt": "Singapore is famous for urban tourism, Marina Bay, and modern infrastructure."
}

# Create embeddings
texts = list(documents.values())
names = list(documents.keys())

print("Creating embeddings...")
embeddings = model.encode(texts, convert_to_numpy=True).astype("float32")

# Build FAISS index
dim = embeddings.shape[1]
index = faiss.IndexFlatL2(dim)
index.add(embeddings)

print("FAISS index ready!")

# Search loop
while True:
    query = input("\nEnter search query (or 'exit'): ")
    if query.lower() == "exit":
        break

    q_vec = model.encode([query], convert_to_numpy=True).astype("float32")
    D, I = index.search(q_vec, 3)

    print("\n🔍 Search Results:\n")
    for rank, idx in enumerate(I[0]):
        print(f"Result {rank+1}: {names[idx]}")
        print(f"Text: {documents[names[idx]]}")
        print("-" * 50)
