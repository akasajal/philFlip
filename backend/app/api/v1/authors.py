from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status,
)

from app.api.deps import get_author_service, get_pagination_params
from app.schemas.author import (
    AuthorCreate,
    AuthorResponse,
    AuthorUpdate,
)
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.services.author_service import AuthorService
from app.utils.pagination import build_paginated_response

router = APIRouter(
    prefix="/authors",
    tags=["Authors"],
)


@router.get(
    "/",
    response_model=PaginatedResponse[AuthorResponse],
)
def get_authors(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: AuthorService = Depends(get_author_service),
):
    page = service.get_paginated(
        page=pagination.page,
        size=pagination.size,
    )

    return build_paginated_response(
        page,
        pagination,
    )


@router.get(
    "/{slug}",
    response_model=AuthorResponse,
)
def get_author(
    slug: str,
    service: AuthorService = Depends(get_author_service),
):
    author = service.get_by_slug(slug)

    if author is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Author not found.",
        )

    return author


@router.post(
    "/",
    response_model=AuthorResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_author(
    data: AuthorCreate,
    service: AuthorService = Depends(get_author_service),
):
    return service.create(data)


@router.patch(
    "/{slug}",
    response_model=AuthorResponse,
)
def update_author(
    slug: str,
    data: AuthorUpdate,
    service: AuthorService = Depends(get_author_service),
):
    author = service.get_by_slug(slug)

    if author is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Author not found.",
        )

    return service.update(author, data)


@router.delete(
    "/{slug}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_author(
    slug: str,
    service: AuthorService = Depends(get_author_service),
):
    author = service.get_by_slug(slug)

    if author is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Author not found.",
        )

    service.delete(author)

    return Response(status_code=status.HTTP_204_NO_CONTENT)
