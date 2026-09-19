from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.event import Event
from app.schemas.event import EventCreate, EventUpdate
from app.schemas.pagination import Page
from app.services.base_service import BaseService
from app.utils.pagination import calculate_offset


class EventService(BaseService[Event, EventCreate, EventUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Event)

    def get_by_slug(self, slug: str) -> Event | None:
        statement = select(Event).where(Event.slug == slug)
        return self.db.scalar(statement)

    def get_paginated(
        self,
        page: int,
        size: int,
    ) -> Page[Event]:
        # Sort events reverse-chronologically:
        # Most recent at top (e.g. 1971 Rawls), oldest at bottom (e.g. 585 BCE Thales)
        all_events = self.get_all()
        all_events.sort(
            key=lambda e: (e.year_num, e.event_date or date.min),
            reverse=True,
        )

        total = len(all_events)
        offset = calculate_offset(page, size)
        items = all_events[offset : offset + size]

        return Page(
            items=items,
            total=total,
        )
