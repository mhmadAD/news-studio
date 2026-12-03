# تنقل المقالات الـ15 من 
#JSON
# إلى قاعدة البيانات تلقائياً.



import json
from datetime import timezone
from sqlmodel import Session, select
from models import Article
from database import engine, create_db_and_tables


def seed_database():
    create_db_and_tables()

    with open("data/articles.json", encoding="utf-8") as file:
        articles = json.load(file)

    with Session(engine) as session:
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

        session.commit()

    print("Database seeded successfully!")


if __name__ == "__main__":
    seed_database()
