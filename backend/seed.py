#تعبئة قاعدة البيانات بالبيانات الأولية
# Populate the database with initial data

import json
from pathlib import Path
from datetime import timezone
from sqlmodel import Session, select
from models import Article
from database import engine, create_db_and_tables


BASE_DIR = Path(__file__).resolve().parent
ARTICLES_FILE = BASE_DIR / "data" / "articles.json"


def seed_database():
    create_db_and_tables()

    with open(ARTICLES_FILE, encoding="utf-8") as file:
        articles = json.load(file)

    valid_sources = {item["source"] for item in articles}

    with Session(engine) as session:

        db_articles = session.exec(select(Article)).all()

        for article in db_articles:
            if article.source not in valid_sources:
                print("Extra article:", article.id, article.title)

        for item in articles:
            existing = session.exec(
                select(Article).where(
                    Article.source == item["source"]
                )
            ).first()

            if existing is None:
                article = Article.model_validate(item)

                if article.created_at.tzinfo is None:
                    article.created_at = article.created_at.replace(
                        tzinfo=timezone.utc
                    )

                session.add(article)

            else:
                existing.title = item["title"]
                existing.body = item["body"]
                session.add(existing)

        session.commit()

    print("Database seeded successfully!")


if __name__ == "__main__":
    seed_database()