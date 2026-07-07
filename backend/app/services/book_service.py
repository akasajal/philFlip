from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.book import Book
from app.schemas.book import BookCreate, BookUpdate
from app.services.base_service import BaseService


class BookService(BaseService[Book, BookCreate, BookUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Book)

    def get_by_slug(self, slug: str) -> Book | None:
        statement = select(Book).where(Book.slug == slug)
        return self.db.scalar(statement)
