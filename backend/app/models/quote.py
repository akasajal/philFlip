from sqlalchemy import Boolean, String, Text, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel
from app.associations.quote_theme import quote_theme

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.author import Author
    from app.models.theme import Theme
    from app.models.source import Source

class Quote(BaseModel):
    __tablename__ = "quotes"

    slug: Mapped[str] = mapped_column(
        String(150),
        unique=True,
        index=True,
        nullable=False,
    )

    text: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    context: Mapped[str | None] = mapped_column(
        Text,
    )

    interpretation: Mapped[str | None] = mapped_column(
        Text,
    )

    language: Mapped[str] = mapped_column(
        String(50),
        default="English",
    )

    is_verified: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
    )

    author_id: Mapped[int] = mapped_column(
        ForeignKey("authors.id"),
        nullable=False,
    )

    author: Mapped["Author"] = relationship(
    back_populates="quotes",
    )

    themes: Mapped[list["Theme"]] = relationship(
        secondary=quote_theme,
        back_populates="quotes",
    )

    source_id: Mapped[int | None] = mapped_column(
        ForeignKey("sources.id"),
    )

    source: Mapped["Source | None"] = relationship(
        back_populates="quotes",
    )