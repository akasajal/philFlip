from datetime import datetime

from pydantic import BaseModel, ConfigDict


class BookBase(BaseModel):
    slug: str
    title: str
    summary: str | None = None
    published_year: int | None = None


class BookCreate(BookBase):
    pass


class BookUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    summary: str | None = None
    published_year: int | None = None


class BookResponse(BookBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
