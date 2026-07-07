from datetime import datetime

from pydantic import BaseModel, ConfigDict


class AuthorBase(BaseModel):
    slug: str
    name: str
    birth_year: int | None = None
    death_year: int | None = None
    birth_place: str | None = None
    biography: str | None = None
    image: str | None = None


class AuthorCreate(AuthorBase):
    pass


class AuthorUpdate(BaseModel):
    slug: str | None = None
    name: str | None = None
    birth_year: int | None = None
    death_year: int | None = None
    birth_place: str | None = None
    biography: str | None = None
    image: str | None = None


class AuthorResponse(AuthorBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )

class AuthorSummary(BaseModel):
    id: int
    slug: str
    name: str

    model_config = ConfigDict(
        from_attributes=True,
    )