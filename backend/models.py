



from datetime import datetime, timezone
from sqlmodel import Field, SQLModel


class Article(SQLModel, table=True):
    __tablename__ = "articles"

    id: int | None = Field(default=None, primary_key=True)
    title: str
    body: str
    source: str
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )
class ArticleCreate(SQLModel):
    title: str
    body: str
    source: str

from pydantic import BaseModel, Field as PydanticField


class AIRequest(BaseModel):
    article: str = PydanticField(min_length=1)

class CheckRequest(BaseModel):
    original_article: str = PydanticField(min_length=1)
    article: str = PydanticField(min_length=1)

class ClassificationRequest(BaseModel):
    title: str
    body: str