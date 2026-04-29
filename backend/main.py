from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import re
import string
import os

app = FastAPI(title="Fake News Detector API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and vectorizer
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "model.pkl")
VEC_PATH = os.path.join(BASE_DIR, "models", "vectorizer.pkl")

try:
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VEC_PATH)
    print("✅ Model and vectorizer loaded successfully.")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    print("Run 'python train.py' first to train and save the model.")
    model = None
    vectorizer = None


class NewsInput(BaseModel):
    text: str


class PredictionResult(BaseModel):
    label: str
    confidence: float
    is_fake: bool
    fake_probability: float
    real_probability: float


def clean_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r'https?://\S+|www\.\S+', '', text)
    text = re.sub(r'<.*?>', '', text)
    text = text.translate(str.maketrans('', '', string.punctuation))
    text = re.sub(r'\s+', ' ', text).strip()
    return text


@app.post("/predict", response_model=PredictionResult)
def predict(news: NewsInput):
    if model is None or vectorizer is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Please run 'python train.py' first."
        )
    if not news.text or len(news.text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Text is too short. Please provide more content.")

    cleaned = clean_text(news.text)
    vec = vectorizer.transform([cleaned])
    proba = model.predict_proba(vec)[0]
    label_idx = int(model.predict(vec)[0])

    # proba[0] = fake probability, proba[1] = real probability
    return {
        "label": "REAL" if label_idx == 1 else "FAKE",
        "confidence": round(float(max(proba)) * 100, 2),
        "is_fake": label_idx == 0,
        "fake_probability": round(float(proba[0]) * 100, 2),
        "real_probability": round(float(proba[1]) * 100, 2),
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "vectorizer_loaded": vectorizer is not None,
    }


@app.get("/")
def root():
    return {"message": "Fake News Detector API. Visit /docs for API documentation."}