from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_pagination_params, get_idea_service
from app.schemas.idea import IdeaResponse
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.services.idea_service import IdeaService
from app.utils.pagination import build_paginated_response

router = APIRouter(prefix="/ideas", tags=["Ideas"])


@router.get("/", response_model=PaginatedResponse[IdeaResponse])
def get_ideas(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: IdeaService = Depends(get_idea_service),
):
    page = service.get_paginated(page=pagination.page, size=pagination.size)
    return build_paginated_response(page, pagination)


@router.get("/{slug}", response_model=IdeaResponse)
def get_idea(
    slug: str,
    service: IdeaService = Depends(get_idea_service),
):
    item = service.get_by_slug(slug)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Idea not found.",
        )
    return item
