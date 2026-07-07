from enum import Enum

from pydantic import BaseModel


class SortDirection(str, Enum):
    ascending = "asc"
    descending = "desc"


class SortParams(BaseModel):
    field: str | None = None
    direction: SortDirection = SortDirection.ascending
