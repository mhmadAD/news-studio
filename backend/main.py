
# Building the API Endpoints
#استقبال الطلبات وإدارة عمليات الـ API
import os
from fastapi import FastAPI, Depends, HTTPException
from sqlmodel import Session, select
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from models import Article, ArticleCreate, AIRequest, CheckRequest
from fastapi.middleware.cors import CORSMiddleware

from prompt_loader import load_prompt
from llm_service import generate_structured, LLMError
from ml_service import classify_article
from models import ClassificationRequest
from schemas import ClassificationResponse

from schemas import (
    SummaryResponse,
    HeadlinesResponse,
    SocialResponse,
    EditResponse,
    CheckResponse
)

from database import get_session, create_db_and_tables, engine


app = FastAPI(
    title="News Studio API",
    root_path=os.getenv("ROOT_PATH", "")
)

# CORS configuration for local and cloud environments

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

create_db_and_tables()

# Health Check

@app.get("/health")
def health_check():
    try:
        # Check the database connection
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {"status": "ok"}

    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )


# Get All Articles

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


# Get Article by ID

@app.get("/articles/{id}")
def get_article(
    id: int,
    session: Session = Depends(get_session)
):
    article = session.get(Article, id)

    if article is None:
        raise HTTPException(
            status_code=404,
            detail="Article not found"
        )

    return article


# Create Article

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


# Delete Article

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


# Update Article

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


# ==========================================
# Day 4 - AI Endpoints with Structured JSON
# ==========================================


# AI Summary

@app.post(
    "/ai/summary",
    response_model=SummaryResponse
)
def summarize_article(request: AIRequest):
    try:
        prompt = load_prompt(
            "summary.txt",
            request.article
        )

        result = generate_structured(
            prompt,
            SummaryResponse
        )

        return result

    except LLMError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error)
        )


# AI Headlines

@app.post(
    "/ai/headlines",
    response_model=HeadlinesResponse
)
def generate_headlines(request: AIRequest):
    try:
        prompt = load_prompt(
            "headlines.txt",
            request.article
        )

        result = generate_structured(
            prompt,
            HeadlinesResponse
        )

        return result

    except LLMError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error)
        )


# AI Social Media Posts

@app.post(
    "/ai/social",
    response_model=SocialResponse
)
def generate_social_posts(request: AIRequest):
    try:
        prompt = load_prompt(
            "social.txt",
            request.article
        )

        result = generate_structured(
            prompt,
            SocialResponse
        )

        return result

    except LLMError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error)
        )


# AI Edit to Policy

@app.post("/ai/edit", response_model=EditResponse)
def edit_article(request: AIRequest):
    try:
        prompt = load_prompt(
            "edit.txt",
            request.article
        )

        result = generate_structured(
            prompt,
            EditResponse
        )

        return result

    except LLMError as error:
        print(f"Edit error: {error}")
        raise HTTPException(
            status_code=502,
            detail="Failed to edit the article. Please try again."
        )


# AI Check Editorial Policy

@app.post(
    "/ai/check",
    response_model=CheckResponse
)
def check_article(request: CheckRequest):
    try:
        prompt = load_prompt(
            "check.txt",
            article=request.article,
            original_article=request.original_article
        )

        result = generate_structured(
            prompt,
            CheckResponse
        )

        return result

    except LLMError:
        raise HTTPException(
            status_code=502,
            detail="Failed to evaluate the article. Please try again."
        )


@app.post("/ml/classify", response_model=ClassificationResponse)
def classify(request: ClassificationRequest):
    return classify_article(request.title, request.body)
