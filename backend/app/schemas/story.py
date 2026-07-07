from datetime import datetime

from pydantic import BaseModel, ConfigDict


class StoryBase(BaseModel):
    slug: str
    title: str
    summary: str | None = None
    content: str | None = None


class StoryCreate(StoryBase):
    pass


class StoryUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    summary: str | None = None
    content: str | None = None


class StoryResponse(StoryBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
