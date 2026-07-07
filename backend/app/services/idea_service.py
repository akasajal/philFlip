from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.idea import Idea
from app.schemas.idea import IdeaCreate, IdeaUpdate
from app.services.base_service import BaseService


class IdeaService(BaseService[Idea, IdeaCreate, IdeaUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Idea)

    def get_by_slug(self, slug: str) -> Idea | None:
        statement = select(Idea).where(Idea.slug == slug)
        return self.db.scalar(statement)
