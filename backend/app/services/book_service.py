from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models.book import Book
from app.schemas.book import BookCreate, BookUpdate
from app.schemas.pagination import Page
from app.services.base_service import BaseService


class BookService(BaseService[Book, BookCreate, BookUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Book)

    def get_paginated(
        self,
        page: int,
        size: int,
        author: str | None = None,
    ) -> Page[Book]:
        statement = select(Book).order_by(Book.published_year.asc().nulls_last())
        if author:
            author_clean = author.strip().lower()
            author_last = author_clean.split("-")[-1]
            statement = statement.where(
                or_(
                    Book.slug.ilike(f"%{author_clean}%"),
                    Book.slug.ilike(f"%{author_last}%"),
                    Book.summary.ilike(f"%{author_clean}%"),
                    Book.summary.ilike(f"%{author_last}%"),
                )
            )
        return self.paginate_statement(statement, page, size)

    def get_by_slug(self, slug: str) -> Book | None:
        statement = select(Book).where(Book.slug == slug)
        return self.db.scalar(statement)
