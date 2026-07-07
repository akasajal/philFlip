from collections.abc import Iterable
from typing import TypeVar

from sqlalchemy.sql import Select
from sqlalchemy.sql.elements import ColumnElement


T = TypeVar("T")


def normalize_filter_value(value: str | None) -> str | None:
    if value is None:
        return None

    normalized_value = value.strip()

    if normalized_value == "":
        return None

    return normalized_value


def apply_filter_conditions(
    statement: Select[tuple[T]],
    conditions: Iterable[ColumnElement[bool]],
) -> Select[tuple[T]]:
    for condition in conditions:
        statement = statement.where(condition)

    return statement
