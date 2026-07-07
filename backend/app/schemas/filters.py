from pydantic import BaseModel


class QuoteFilters(BaseModel):
    author: str | None = None
    theme: str | None = None
    language: str | None = None
    verified: bool | None = None
