from typing import cast

from sqlalchemy.orm import Session

from app.core.constants import RELATED_QUOTES_LIMIT
from app.models.quote import Quote
from app.models.theme import Theme
from app.queries.quote_query import QuoteQuery
from app.schemas.filters import QuoteFilters
from app.schemas.pagination import Page
from app.schemas.quote import (
    QuoteCreate,
    QuoteUpdate,
)
from app.schemas.sorting import SortParams
from app.services.base_service import BaseService


class QuoteService(
    BaseService[
        Quote,
        QuoteCreate,
        QuoteUpdate,
    ]
):
    def __init__(self, db: Session):
        super().__init__(
            db,
            Quote,
        )

    def get_all(self) -> list[Quote]:
        quotes = cast(
            list[Quote],
            QuoteQuery(self.db)
            .eager()
            .sort(None)
            .all(),
        )

        return quotes

    def get_paginated(
        self,
        page: int,
        size: int,
        filters: QuoteFilters | None = None,
        sorting: SortParams | None = None,
    ) -> Page[Quote]:
        quotes = cast(
            Page[Quote],
            QuoteQuery(self.db)
            .eager()
            .filter(filters or QuoteFilters())
            .sort(sorting or SortParams())
            .paginate(page, size)
            .all(),
        )

        return quotes

    def get_by_slug(
        self,
        slug: str,
    ) -> Quote | None:
        return (
            QuoteQuery(self.db)
            .eager()
            .by_slug(slug)
            .first()
        )

    def get_random(self) -> Quote | None:
        return (
            QuoteQuery(self.db)
            .eager()
            .random()
            .first()
        )

    def get_related_by_slug(
        self,
        slug: str,
    ) -> list[Quote] | None:
        quote = self.get_by_slug(slug)

        if quote is None:
            return None

        related_quotes = cast(
            list[Quote],
            QuoteQuery(self.db)
            .eager()
            .related_to(
                quote,
                RELATED_QUOTES_LIMIT,
            )
            .all(),
        )

        return related_quotes

    def update(
        self,
        quote: Quote,
        data: QuoteUpdate,
    ) -> Quote:
        updated_quote = super().update(
            quote,
            data,
        )

        return self.get_by_slug(updated_quote.slug) or updated_quote

    def add_theme(
        self,
        quote: Quote,
        theme: Theme,
    ) -> Quote:
        if theme not in quote.themes:
            quote.themes.append(theme)
            self.db.commit()
            self.db.refresh(quote)

        return quote
