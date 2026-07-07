from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.quote import Quote

class Author(BaseModel):
    __tablename__ = "authors"

    slug: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        index=True,
        nullable=False,
    )

    name: Mapped[str] = mapped_column(
        String(200),
        index=True,
        nullable=False,
    )

    birth_year: Mapped[int | None]

    death_year: Mapped[int | None]

    birth_place: Mapped[str | None] = mapped_column(
        String(200),
    )

    biography: Mapped[str | None] = mapped_column(
        Text,
    )

    image: Mapped[str | None] = mapped_column(
        String(500),
    )

    quotes: Mapped[list["Quote"]] = relationship(
        back_populates="author",
        cascade="all, delete-orphan",
    )