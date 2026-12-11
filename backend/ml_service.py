from pathlib import Path
import joblib

MODEL_PATH = Path(__file__).resolve().parent.parent / "ml" / "classifier.joblib"

artifact = joblib.load(MODEL_PATH)

vectorizer = artifact["vectorizer"]
model = artifact["model"]


def classify_article(title: str, body: str) -> dict:
    text = title + " " + body

    text_tfidf = vectorizer.transform([text])

    prediction = model.predict(text_tfidf)[0]

    probabilities = model.predict_proba(text_tfidf)[0]

    return {
        "category": prediction,
        "probabilities": {
            category: round(float(probability) * 100, 2)
            for category, probability in zip(model.classes_, probabilities)
        }
    }