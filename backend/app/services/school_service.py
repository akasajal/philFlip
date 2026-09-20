from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.school import School
from app.schemas.school import (
    SchoolCreate,
    SchoolUpdate,
)
from app.services.base_service import BaseService


class SchoolService(
    BaseService[
        School,
        SchoolCreate,
        SchoolUpdate,
    ]
):
    def __init__(self, db: Session):
        super().__init__(
            db,
            School,
        )

    def get_by_slug(
        self,
        slug: str,
    ) -> School | None:
        statement = (
            select(School)
            .where(School.slug == slug)
        )

        return self.db.scalar(statement)
