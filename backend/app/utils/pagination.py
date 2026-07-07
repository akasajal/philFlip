from typing import TypeVar

from app.schemas.pagination import (
    Page,
    PaginatedResponse,
    PaginationMeta,
    PaginationParams,
)


T = TypeVar("T")


def calculate_offset(
    page: int,
    size: int,
) -> int:
    return (page - 1) * size


def calculate_total_pages(
    total: int,
    size: int,
) -> int:
    if total == 0:
        return 0

    return (total + size - 1) // size


def calculate_next_page(
    page: int,
    total: int,
    size: int,
) -> int | None:
    pages = calculate_total_pages(
        total,
        size,
    )

    if page >= pages:
        return None

    return page + 1


def calculate_previous_page(page: int) -> int | None:
    if page <= 1:
        return None

    return page - 1


def build_pagination_meta(
    page: int,
    size: int,
    total: int,
) -> PaginationMeta:
    pages = calculate_total_pages(
        total,
        size,
    )

    return PaginationMeta(
        page=page,
        size=size,
        total=total,
        pages=pages,
        has_next=calculate_next_page(
            page,
            total,
            size,
        )
        is not None,
        has_previous=calculate_previous_page(page) is not None,
    )


def build_paginated_response(
    page: Page[T],
    pagination: PaginationParams,
) -> PaginatedResponse[T]:
    return PaginatedResponse(
        items=page.items,
        pagination=build_pagination_meta(
            page=pagination.page,
            size=pagination.size,
            total=page.total,
        ),
    )
