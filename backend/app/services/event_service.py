from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.event import Event
from app.schemas.event import EventCreate, EventUpdate
from app.services.base_service import BaseService


class EventService(BaseService[Event, EventCreate, EventUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Event)

    def get_by_slug(self, slug: str) -> Event | None:
        statement = select(Event).where(Event.slug == slug)
        return self.db.scalar(statement)
