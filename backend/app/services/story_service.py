from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.story import Story
from app.schemas.story import StoryCreate, StoryUpdate
from app.services.base_service import BaseService


class StoryService(BaseService[Story, StoryCreate, StoryUpdate]):
    def __init__(self, db: Session) -> None:
        super().__init__(db, Story)

    def get_by_slug(self, slug: str) -> Story | None:
        statement = select(Story).where(Story.slug == slug)
        return self.db.scalar(statement)
