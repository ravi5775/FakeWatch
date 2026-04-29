"""
train.py — Train the Fake News Detection model.

Usage:
    python train.py

This script:
1. Loads the dataset from data/sample_dataset.csv  (bundled)
   OR data/Fake.csv + data/True.csv  (Kaggle dataset, if downloaded)
2. Cleans and vectorizes the text with TF-IDF
3. Trains Logistic Regression
4. Saves model.pkl + vectorizer.pkl to models/
"""

import os
import re
import string
import pandas as pd
import joblib
from sklearn.linear_model import LogisticRegression
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score

# ── Paths ────────────────────────────────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
MODEL_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODEL_DIR, exist_ok=True)


def clean_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r'https?://\S+|www\.\S+', '', text)
    text = re.sub(r'<.*?>', '', text)
    text = text.translate(str.maketrans('', '', string.punctuation))
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def load_data() -> pd.DataFrame:
    kaggle_fake = os.path.join(DATA_DIR, "Fake.csv")
    kaggle_real = os.path.join(DATA_DIR, "True.csv")
    welfake = os.path.join(DATA_DIR, "WELFake_Dataset.csv")
    sample = os.path.join(DATA_DIR, "sample_dataset.csv")

    if os.path.exists(kaggle_fake) and os.path.exists(kaggle_real):
        print("📂 Loading Kaggle Fake/Real News dataset…")
        fake_df = pd.read_csv(kaggle_fake)
        real_df = pd.read_csv(kaggle_real)
        fake_df["label"] = 0
        real_df["label"] = 1
        df = pd.concat([fake_df, real_df], ignore_index=True)
        df["content"] = (df["title"].fillna("") + " " + df["text"].fillna("")).apply(clean_text)
        print(f"   ✔ {len(df):,} rows loaded")
        return df

    if os.path.exists(welfake):
        print("📂 Loading WELFake dataset…")
        df = pd.read_csv(welfake)
        # WELFake columns: Unnamed: 0, title, text, label
        df = df.dropna(subset=["label"])
        df["content"] = (df["title"].fillna("") + " " + df["text"].fillna("")).apply(clean_text)
        print(f"   ✔ {len(df):,} rows loaded")
        return df

    if os.path.exists(sample):
        print("📂 Loading bundled sample dataset…")
        df = pd.read_csv(sample)
        df["content"] = (df["title"].fillna("") + " " + df["text"].fillna("")).apply(clean_text)
        print(f"   ✔ {len(df):,} rows loaded")
        return df

    raise FileNotFoundError(
        "No dataset found. Download one of:\n"
        "  • Kaggle Fake/Real: https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset\n"
        "  • WELFake:          https://www.kaggle.com/datasets/saurabhshahane/fake-news-classification\n"
        "Place the CSV file(s) in the data/ folder and re-run."
    )


def main():
    df = load_data()

    X_train, X_test, y_train, y_test = train_test_split(
        df["content"], df["label"], test_size=0.2, random_state=42, stratify=df["label"]
    )
    print(f"Train: {len(X_train):,}  |  Test: {len(X_test):,}")

    print("\n🔤 Vectorizing with TF-IDF…")
    vectorizer = TfidfVectorizer(max_features=50_000, ngram_range=(1, 2), sublinear_tf=True)
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    print("🤖 Training Logistic Regression…")
    model = LogisticRegression(max_iter=1000, C=1.0, solver="lbfgs", n_jobs=-1)
    model.fit(X_train_vec, y_train)

    y_pred = model.predict(X_test_vec)
    acc = accuracy_score(y_test, y_pred)
    print(f"\n✅ Accuracy: {acc:.4f}")
    print(classification_report(y_test, y_pred, target_names=["Fake", "Real"]))

    model_path = os.path.join(MODEL_DIR, "model.pkl")
    vec_path = os.path.join(MODEL_DIR, "vectorizer.pkl")
    joblib.dump(model, model_path)
    joblib.dump(vectorizer, vec_path)
    print(f"💾 Saved  →  {model_path}")
    print(f"💾 Saved  →  {vec_path}")


if __name__ == "__main__":
    main()
