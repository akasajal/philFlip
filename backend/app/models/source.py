from sqlalchemy import Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.quote import Quote

class Source(BaseModel):
    __tablename__ = "sources"

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    chapter: Mapped[str | None] = mapped_column(
        String(100),
    )

    section: Mapped[str | None] = mapped_column(
        String(100),
    )

    publication_year: Mapped[int | None] = mapped_column(
        Integer,
    )

    notes: Mapped[str | None] = mapped_column(
        Text,
    )

    quotes: Mapped[list["Quote"]] = relationship(
        back_populates="source",
    )