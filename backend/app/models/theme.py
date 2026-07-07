from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship


from app.models.base import BaseModel
from app.associations.quote_theme import quote_theme

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.quote import Quote

class Theme(BaseModel):
    __tablename__ = "themes"

    slug: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        index=True,
        nullable=False,
    )

    name: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        nullable=False,
    )

    description: Mapped[str | None] = mapped_column(
        Text,
    )

    quotes: Mapped[list["Quote"]] = relationship(
    secondary=quote_theme,
    back_populates="themes",
    )
    

