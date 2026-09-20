from sqlalchemy import or_, select
from sqlalchemy.orm import Session, selectinload

from app.models.author import Author
from app.models.book import Book
from app.models.event import Event
from app.models.idea import Idea
from app.models.quote import Quote
from app.models.story import Story
from app.models.theme import Theme
from app.schemas.search import SearchResponse


class SearchService:
    def __init__(self, db: Session):
        self.db = db

    def search(
        self,
        query: str,
        limit: int,
    ) -> SearchResponse:
        search_pattern = f"%{query}%"

        quotes = self._search_quotes(search_pattern, limit)
        authors = self._search_authors(search_pattern, limit)
        themes = self._search_themes(search_pattern, limit)
        books = self._search_books(search_pattern, limit)
        ideas = self._search_ideas(search_pattern, limit)
        stories = self._search_stories(search_pattern, limit)
        events = self._search_events(search_pattern, limit)

        return SearchResponse(
            query=query,
            quotes=quotes,
            authors=authors,
            themes=themes,
            books=books,
            ideas=ideas,
            stories=stories,
            events=events,
        )

    def _search_quotes(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Quote]:
        statement = (
            select(Quote)
            .where(
                or_(
                    Quote.text.ilike(search_pattern),
                    Quote.context.ilike(search_pattern),
                    Quote.interpretation.ilike(search_pattern),
                )
            )
            .options(
                selectinload(Quote.author),
            )
            .order_by(Quote.id)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_authors(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Author]:
        statement = (
            select(Author)
            .where(
                or_(
                    Author.name.ilike(search_pattern),
                    Author.slug.ilike(search_pattern),
                    Author.biography.ilike(search_pattern),
                )
            )
            .order_by(Author.name)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_themes(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Theme]:
        statement = (
            select(Theme)
            .where(
                or_(
                    Theme.name.ilike(search_pattern),
                    Theme.slug.ilike(search_pattern),
                    Theme.description.ilike(search_pattern),
                )
            )
            .order_by(Theme.name)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_books(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Book]:
        statement = (
            select(Book)
            .where(
                or_(
                    Book.title.ilike(search_pattern),
                    Book.slug.ilike(search_pattern),
                    Book.summary.ilike(search_pattern),
                )
            )
            .order_by(Book.published_year.asc().nulls_last())
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_ideas(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Idea]:
        statement = (
            select(Idea)
            .where(
                or_(
                    Idea.title.ilike(search_pattern),
                    Idea.slug.ilike(search_pattern),
                    Idea.description.ilike(search_pattern),
                )
            )
            .order_by(Idea.title)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_stories(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Story]:
        statement = (
            select(Story)
            .where(
                or_(
                    Story.title.ilike(search_pattern),
                    Story.slug.ilike(search_pattern),
                    Story.summary.ilike(search_pattern),
                    Story.content.ilike(search_pattern),
                )
            )
            .order_by(Story.title)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())

    def _search_events(
        self,
        search_pattern: str,
        limit: int,
    ) -> list[Event]:
        statement = (
            select(Event)
            .where(
                or_(
                    Event.title.ilike(search_pattern),
                    Event.slug.ilike(search_pattern),
                    Event.description.ilike(search_pattern),
                )
            )
            .order_by(Event.id)
            .limit(limit)
        )

        return list(self.db.scalars(statement).all())
