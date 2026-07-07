from datetime import date

from sqlalchemy import Date, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import BaseModel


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