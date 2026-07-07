from datetime import date, datetime

from pydantic import BaseModel, ConfigDict


class EventBase(BaseModel):
    slug: str
    title: str
    event_date: date | None = None
    description: str | None = None


class EventCreate(EventBase):
    pass


class EventUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    event_date: date | None = None
    description: str | None = None


class EventResponse(EventBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
