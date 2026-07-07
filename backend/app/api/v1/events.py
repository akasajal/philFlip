from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_pagination_params, get_event_service
from app.schemas.event import EventResponse
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.services.event_service import EventService
from app.utils.pagination import build_paginated_response

router = APIRouter(prefix="/events", tags=["Events"])


@router.get("/", response_model=PaginatedResponse[EventResponse])
def get_events(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: EventService = Depends(get_event_service),
):
    page = service.get_paginated(page=pagination.page, size=pagination.size)
    return build_paginated_response(page, pagination)


@router.get("/{slug}", response_model=EventResponse)
def get_event(
    slug: str,
    service: EventService = Depends(get_event_service),
):
    item = service.get_by_slug(slug)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found.",
        )
    return item
