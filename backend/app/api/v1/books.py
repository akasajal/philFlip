from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_pagination_params, get_book_service
from app.schemas.book import BookResponse
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.services.book_service import BookService
from app.utils.pagination import build_paginated_response

router = APIRouter(prefix="/books", tags=["Books"])


@router.get("/", response_model=PaginatedResponse[BookResponse])
def get_books(
    author: str | None = None,
    pagination: PaginationParams = Depends(get_pagination_params),
    service: BookService = Depends(get_book_service),
):
    page = service.get_paginated(
        page=pagination.page,
        size=pagination.size,
        author=author,
    )
    return build_paginated_response(page, pagination)


@router.get("/{slug}", response_model=BookResponse)
def get_book(
    slug: str,
    service: BookService = Depends(get_book_service),
):
    item = service.get_by_slug(slug)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found.",
        )
    return item
