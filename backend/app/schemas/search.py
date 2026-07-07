from pydantic import BaseModel

from app.schemas.author import AuthorSummary
from app.schemas.quote import QuoteSummary
from app.schemas.theme import ThemeSummary


class SearchResponse(BaseModel):
    query: str
    quotes: list[QuoteSummary]
    authors: list[AuthorSummary]
    themes: list[ThemeSummary]
