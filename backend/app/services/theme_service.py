from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.theme import Theme
from app.schemas.theme import (
    ThemeCreate,
    ThemeUpdate,
)
from app.services.base_service import BaseService


class ThemeService(
    BaseService[
        Theme,
        ThemeCreate,
        ThemeUpdate,
    ]
):
    def __init__(self, db: Session):
        super().__init__(
            db,
            Theme,
        )

    def get_by_slug(
        self,
        slug: str,
    ) -> Theme | None:
        statement = (
            select(Theme)
            .where(Theme.slug == slug)
        )

        return self.db.scalar(statement)