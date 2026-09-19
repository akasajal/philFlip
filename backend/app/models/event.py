from datetime import date

from sqlalchemy import Date, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import BaseModel


BCE_EVENTS: dict[str, int] = {
    "thales-solar-eclipse": -585,
    "buddha-enlightenment": -528,
    "pre-socratic-heraclitus-book": -499,
    "battle-of-salamis": -480,
    "trial-of-socrates": -399,
    "execution-of-socrates-399bc": -399,
    "socrates-trial-execution": -399,
    "founding-platos-academy": -387,
    "founding-platonic-academy": -387,
    "aristotle-tutors-alexander": -343,
    "founding-aristotelian-lyceum": -335,
    "death-of-alexander": -323,
    "epicurus-founds-garden": -306,
    "zeno-founds-stoicism": -300,
    "qin-burning-of-books": -213,
    "death-of-cicero": -43,
}


class Event(BaseModel):
    __tablename__ = "events"

    slug: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        index=True,
        nullable=False,
    )

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    event_date: Mapped[date | None] = mapped_column(
        Date,
    )

    description: Mapped[str | None] = mapped_column(
        Text,
    )

    @property
    def era(self) -> str:
        return "BCE" if self.slug in BCE_EVENTS else "CE"

    @property
    def year_num(self) -> int:
        if self.slug in BCE_EVENTS:
            return BCE_EVENTS[self.slug]
        if self.event_date:
            return self.event_date.year
        return 0

    @property
    def year_display(self) -> str:
        if self.slug in BCE_EVENTS:
            return f"{abs(BCE_EVENTS[self.slug])} BCE"
        if self.event_date:
            return f"{self.event_date.year} CE"
        return ""