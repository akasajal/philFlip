from typing import Generic, TypeVar

from pydantic import BaseModel


T = TypeVar("T")


class PaginationParams(BaseModel):
    page: int
    size: int


class PaginationMeta(BaseModel):
    page: int
    size: int
    total: int
    pages: int
    has_next: bool
    has_previous: bool


class Page(BaseModel, Generic[T]):
    items: list[T]
    total: int


class PaginatedResponse(BaseModel, Generic[T]):
    items: list[T]
    pagination: PaginationMeta
