from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.author import Author
from app.schemas.author import (
    AuthorCreate,
    AuthorUpdate,
)
from app.services.base_service import BaseService

class AuthorService(
    BaseService[
        Author,
        AuthorCreate,
        AuthorUpdate,
    ]
):
    def __init__(self, db: Session):
        super().__init__(
            db,
            Author,
        )

    def get_by_slug(self, slug: str) -> Author | None:
        statement = select(Author).where(
            Author.slug == slug
        )

        return self.db.scalar(statement)
    
    