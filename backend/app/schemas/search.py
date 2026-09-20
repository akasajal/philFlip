from pydantic import BaseModel

from app.schemas.author import AuthorSummary
from app.schemas.book import BookResponse
from app.schemas.event import EventResponse
from app.schemas.idea import IdeaResponse
from app.schemas.quote import QuoteSummary
from app.schemas.story import StoryResponse
from app.schemas.theme import ThemeSummary


class SearchResponse(BaseModel):
    query: str
    quotes: list[QuoteSummary] = []
    authors: list[AuthorSummary] = []
    themes: list[ThemeSummary] = []
    books: list[BookResponse] = []
    ideas: list[IdeaResponse] = []
    stories: list[StoryResponse] = []
    events: list[EventResponse] = []
