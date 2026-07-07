from sqlalchemy import Column, ForeignKey, Table

from app.models.base import Base


quote_theme = Table(
    "quote_theme",
    Base.metadata,

    Column(
        "quote_id",
        ForeignKey("quotes.id", ondelete="CASCADE"),
        primary_key=True,
    ),

    Column(
        "theme_id",
        ForeignKey("themes.id", ondelete="CASCADE"),
        primary_key=True,
    ),
)