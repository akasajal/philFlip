from typing import Self

from sqlalchemy import case, false, func, select
from sqlalchemy.orm import Session, selectinload
from sqlalchemy.sql.elements import ColumnElement

from app.associations.quote_theme import quote_theme
from app.core.constants import RELATED_QUOTE_WEIGHTS
from app.models.author import Author
from app.models.quote import Quote
from app.models.theme import Theme
from app.queries.base_query import BaseQuery
from app.schemas.filters import QuoteFilters
from app.schemas.sorting import SortParams
from app.utils.filters import apply_filter_conditions, normalize_filter_value
from app.utils.sorting import SortRule, apply_sorting


class QuoteQuery(BaseQuery[Quote]):
    def __init__(self, db: Session) -> None:
        super().__init__(
            db,
            select(Quote),
        )

    def eager(self) -> Self:
        self.statement = self.statement.options(
            selectinload(Quote.author),
            selectinload(Quote.source),
            selectinload(Quote.themes),
        )

        return self

    def filter(
        self,
        filters: QuoteFilters | None,
    ) -> Self:
        if filters is None:
            return self

        conditions: list[ColumnElement[bool]] = []

        author = normalize_filter_value(filters.author)
        theme = normalize_filter_value(filters.theme)
        language = normalize_filter_value(filters.language)

        if author is not None:
            conditions.append(
                Quote.author.has(
                    func.lower(Author.slug) == author.lower()
                )
            )

        if theme is not None:
            conditions.append(
                Quote.themes.any(
                    func.lower(Theme.slug) == theme.lower()
                )
            )

        if language is not None:
            conditions.append(
                func.lower(Quote.language) == language.lower()
            )

        if filters.verified is not None:
            conditions.append(Quote.is_verified.is_(filters.verified))

        self.statement = apply_filter_conditions(
            self.statement,
            conditions,
        )

        return self

    def sort(
        self,
        sorting: SortParams | None,
    ) -> Self:
        if sorting is None or sorting.field is None:
            self.statement = self.statement.order_by(Quote.id)

            return self

        self.statement = apply_sorting(
            self.statement,
            sorting,
            self._sort_rules(),
        )

        return self

    def by_slug(
        self,
        slug: str,
    ) -> Self:
        self.statement = self.statement.where(Quote.slug == slug)

        return self

    def random(self) -> Self:
        self.statement = self.statement.order_by(func.random())

        return self

    def related_to(
        self,
        quote: Quote,
        limit: int,
    ) -> Self:
        score = self._related_score(quote)

        self.statement = (
            self.statement
            .where(Quote.id != quote.id)
            .where(score > 0)
            .order_by(
                score.desc(),
                Quote.id,
            )
            .limit(limit)
        )

        return self

    def verified(
        self,
        value: bool = True,
    ) -> Self:
        self.statement = self.statement.where(Quote.is_verified.is_(value))

        return self

    def language(
        self,
        language: str,
    ) -> Self:
        self.statement = self.statement.where(
            func.lower(Quote.language) == language.lower()
        )

        return self

    def author(
        self,
        slug: str,
    ) -> Self:
        self.statement = self.statement.where(
            Quote.author.has(
                func.lower(Author.slug) == slug.lower()
            )
        )

        return self

    def theme(
        self,
        slug: str,
    ) -> Self:
        self.statement = self.statement.where(
            Quote.themes.any(
                func.lower(Theme.slug) == slug.lower()
            )
        )

        return self

    def _sort_rules(self) -> dict[str, SortRule]:
        return {
            "created_at": SortRule(Quote.created_at),
            "updated_at": SortRule(Quote.updated_at),
            "author": SortRule(
                func.lower(Author.name),
                join=Quote.author,
            ),
            "random": SortRule(
                func.random(),
                honors_direction=False,
            ),
        }

    def _related_score(self, quote: Quote):
        return (
            case(
                (
                    self._shares_theme_with(quote),
                    RELATED_QUOTE_WEIGHTS["shared_theme"],
                ),
                else_=0,
            )
            + case(
                (
                    Quote.author_id == quote.author_id,
                    RELATED_QUOTE_WEIGHTS["same_author"],
                ),
                else_=0,
            )
            + case(
                (
                    self._shares_source_with(quote),
                    RELATED_QUOTE_WEIGHTS["same_source"],
                ),
                else_=0,
            )
        )

    def _shares_theme_with(
        self,
        quote: Quote,
    ) -> ColumnElement[bool]:
        quote_theme_ids = (
            select(quote_theme.c.theme_id)
            .where(quote_theme.c.quote_id == quote.id)
        )

        return Quote.themes.any(Theme.id.in_(quote_theme_ids))

    def _shares_source_with(
        self,
        quote: Quote,
    ) -> ColumnElement[bool]:
        if quote.source_id is None:
            return false()

        return Quote.source_id == quote.source_id
