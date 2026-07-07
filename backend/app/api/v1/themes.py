from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from app.api.deps import get_pagination_params, get_theme_service
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.schemas.theme import (
    ThemeCreate,
    ThemeResponse,
)
from app.services.theme_service import ThemeService
from app.utils.pagination import build_paginated_response

router = APIRouter(
    prefix="/themes",
    tags=["Themes"],
)


@router.get(
    "/",
    response_model=PaginatedResponse[ThemeResponse],
)
def get_themes(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: ThemeService = Depends(get_theme_service),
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
    response_model=ThemeResponse,
)
def get_theme(
    slug: str,
    service: ThemeService = Depends(get_theme_service),
):
    theme = service.get_by_slug(slug)

    if theme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Theme not found.",
        )

    return theme


@router.post(
    "/",
    response_model=ThemeResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_theme(
    data: ThemeCreate,
    service: ThemeService = Depends(get_theme_service),
):
    return service.create(data)

