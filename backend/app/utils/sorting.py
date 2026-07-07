from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from typing import Any, TypeVar

from sqlalchemy.sql import Select
from sqlalchemy.sql.elements import ColumnElement

from app.schemas.sorting import SortDirection, SortParams


T = TypeVar("T")
DESCENDING_SORT_PREFIX = "-"


@dataclass(frozen=True)
class SortRule:
    expression: ColumnElement[Any]
    join: Any | None = None
    honors_direction: bool = True


def parse_sort_value(
    sort: str | None,
    allowed_fields: Iterable[str],
) -> SortParams:
    allowed_field_set = set(allowed_fields)

    if sort is None:
        return SortParams()

    sort_value = sort.strip()

    if sort_value == "":
        return SortParams()

    direction = SortDirection.ascending

    if sort_value.startswith(DESCENDING_SORT_PREFIX):
        direction = SortDirection.descending
        sort_value = sort_value.removeprefix(DESCENDING_SORT_PREFIX)

    if sort_value not in allowed_field_set:
        supported_fields = ", ".join(sorted(allowed_field_set))
        raise ValueError(
            f"Unsupported sort field '{sort}'. Supported fields: {supported_fields}."
        )

    return SortParams(
        field=sort_value,
        direction=direction,
    )


def apply_sorting(
    statement: Select[tuple[T]],
    sorting: SortParams,
    sort_rules: Mapping[str, SortRule],
) -> Select[tuple[T]]:
    if sorting.field is None:
        return statement

    sort_rule = sort_rules[sorting.field]

    if sort_rule.join is not None:
        statement = statement.join(sort_rule.join)

    expression = sort_rule.expression

    if sort_rule.honors_direction:
        if sorting.direction == SortDirection.descending:
            expression = expression.desc()
        else:
            expression = expression.asc()

    return statement.order_by(expression)
