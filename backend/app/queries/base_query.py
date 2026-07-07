from typing import Generic, Self, TypeVar

from sqlalchemy import func, select
from sqlalchemy.orm import Session
from sqlalchemy.sql import Select

from app.schemas.pagination import Page
from app.utils.pagination import calculate_offset


ModelType = TypeVar("ModelType")


class BaseQuery(Generic[ModelType]):
    def __init__(
        self,
        db: Session,
        statement: Select[tuple[ModelType]],
    ) -> None:
        self.db = db
        self.statement = statement
        self.page: int | None = None
        self.size: int | None = None

    def paginate(
        self,
        page: int,
        size: int,
    ) -> Self:
        self.page = page
        self.size = size

        return self

    def all(self) -> Page[ModelType] | list[ModelType]:
        if self.page is not None and self.size is not None:
            return self._paginated()

        return list(self.db.scalars(self.statement).all())

    def first(self) -> ModelType | None:
        return self.db.scalar(self.statement.limit(1))

    def _paginated(self) -> Page[ModelType]:
        if self.page is None or self.size is None:
            raise RuntimeError("Query pagination has not been configured.")

        count_statement = select(func.count()).select_from(
            self.statement.order_by(None).subquery()
        )

        total = self.db.scalar(count_statement) or 0
        items = self.db.scalars(
            self.statement
            .offset(
                calculate_offset(
                    self.page,
                    self.size,
                )
            )
            .limit(self.size)
        ).all()

        return Page(
            items=list(items),
            total=total,
        )
