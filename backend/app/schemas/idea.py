from datetime import datetime

from pydantic import BaseModel, ConfigDict


class IdeaBase(BaseModel):
    slug: str
    title: str
    description: str | None = None


class IdeaCreate(IdeaBase):
    pass


class IdeaUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    description: str | None = None


class IdeaResponse(IdeaBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
