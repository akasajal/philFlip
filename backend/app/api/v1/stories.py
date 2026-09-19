from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_pagination_params, get_story_service
from app.schemas.story import StoryResponse
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.services.story_service import StoryService
from app.utils.pagination import build_paginated_response

router = APIRouter(prefix="/stories", tags=["Stories"])


@router.get("/", response_model=PaginatedResponse[StoryResponse])
def get_storys(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: StoryService = Depends(get_story_service),
):
    page = service.get_paginated(page=pagination.page, size=pagination.size)
    return build_paginated_response(page, pagination)


@router.get("/{slug}", response_model=StoryResponse)
def get_story(
    slug: str,
    service: StoryService = Depends(get_story_service),
):
    item = service.get_by_slug(slug)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Story not found.",
        )
    return item
