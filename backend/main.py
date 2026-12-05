# Building the API Endpoints


from fastapi import FastAPI, Depends, HTTPException
from sqlmodel import Session, select
from models import Article, ArticleCreate
from fastapi.middleware.cors import CORSMiddleware

from database import get_session, create_db_and_tables

app = FastAPI(title="News Studio API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
create_db_and_tables()


@app.get("/articles")
def get_articles(
    source: str | None = None,
    session: Session = Depends(get_session)
):
    statement = select(Article)

    if source:
        statement = statement.where(
            Article.source.contains(source)
        )

    articles = session.exec(statement).all()

    return articles



@app.get("/articles/{id}")
def get_article(id: int, session: Session = Depends(get_session)):
    article = session.get(Article, id)

    if article is None:
        raise HTTPException(
            status_code=404,
            detail="Article not found"
        )

    return article



@app.post("/articles", status_code=201)
def create_article(
    article: ArticleCreate,
    session: Session = Depends(get_session)
):
    db_article = Article.model_validate(article)

    session.add(db_article)
    session.commit()
    session.refresh(db_article)

    return db_article


@app.delete("/articles/{id}")
def delete_article(
    id: int,
    session: Session = Depends(get_session)
):
    article = session.get(Article, id)

    if article is None:
        raise HTTPException(
            status_code=404,
            detail="Article not found"
        )

    session.delete(article)
    session.commit()

    return {"message": "Article deleted successfully"}




@app.put("/articles/{id}")
def update_article(
    id: int,
    article: ArticleCreate,
    session: Session = Depends(get_session)
):
    db_article = session.get(Article, id)

    if db_article is None:
        raise HTTPException(
            status_code=404,
            detail="Article not found"
        )

    db_article.title = article.title
    db_article.body = article.body
    db_article.source = article.source

    session.add(db_article)
    session.commit()
    session.refresh(db_article)

    return db_article
