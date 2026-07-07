from typing import Generic, TypeVar

from pydantic import BaseModel
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.schemas.pagination import Page
from app.utils.pagination import calculate_offset


ModelType = TypeVar("ModelType")
CreateSchema = TypeVar("CreateSchema", bound=BaseModel)
UpdateSchema = TypeVar("UpdateSchema", bound=BaseModel)


class BaseService(
    Generic[
        ModelType,
        CreateSchema,
        UpdateSchema,
    ]
):
    def __init__(
        self,
        db: Session,
        model: type[ModelType],
    ) -> None:
        self.db = db
        self.model = model

    def get_all(self) -> list[ModelType]:
        statement = select(self.model)

        return list(self.db.scalars(statement).all())

    def get_paginated(
        self,
        page: int,
        size: int,
    ) -> Page[ModelType]:
        statement = (
            select(self.model)
            .order_by(self.model.id)
        )

        return self.paginate_statement(
            statement,
            page,
            size,
        )

    def paginate_statement(
        self,
        statement,
        page: int,
        size: int,
    ) -> Page[ModelType]:
        count_statement = select(func.count()).select_from(
            statement.order_by(None).subquery()
        )

        total = self.db.scalar(count_statement) or 0
        items = self.db.scalars(
            statement
            .offset(
                calculate_offset(
                    page,
                    size,
                )
            )
            .limit(size)
        ).all()

        return Page(
            items=list(items),
            total=total,
        )

    def get_by_id(
        self,
        item_id: int,
    ) -> ModelType | None:
        return self.db.get(
            self.model,
            item_id,
        )

    def create(
        self,
        data: CreateSchema,
    ) -> ModelType:
        item = self.model(
            **data.model_dump()
        )

        self.db.add(item)

        self.db.commit()

        self.db.refresh(item)

        return item

    def update(
        self,
        item: ModelType,
        data: UpdateSchema,
    ) -> ModelType:
        updates = data.model_dump(
            exclude_unset=True,
        )

        for key, value in updates.items():
            setattr(
                item,
                key,
                value,
            )

        self.db.commit()

        self.db.refresh(item)

        return item

    def delete(
        self,
        item: ModelType,
    ) -> None:
        self.db.delete(item)

        self.db.commit()
