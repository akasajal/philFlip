from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.schemas.author import AuthorSummary
from app.schemas.source import SourceSummary
from app.schemas.theme import ThemeSummary

class QuoteBase(BaseModel):
    slug: str
    text: str
    context: str | None = None
    interpretation: str | None = None
    language: str = "English"
    is_verified: bool = True
    author_id: int
    source_id: int | None = None


class QuoteCreate(QuoteBase):
    pass


class QuoteUpdate(BaseModel):
    slug: str | None = None
    text: str | None = None
    context: str | None = None
    interpretation: str | None = None
    language: str | None = None
    is_verified: bool | None = None
    author_id: int | None = None
    source_id: int | None = None


class QuoteSummary(BaseModel):
    id: int
    slug: str
    text: str
    author: AuthorSummary

    model_config = ConfigDict(
        from_attributes=True,
    )


class QuoteResponse(BaseModel):
    id: int
    slug: str
    text: str
    context: str | None
    themes: list[ThemeSummary]
    interpretation: str | None
    language: str
    is_verified: bool
    author: AuthorSummary
    source: SourceSummary | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )
