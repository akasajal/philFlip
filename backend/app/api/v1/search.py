from fastapi import APIRouter, Depends, Query

from app.api.deps import get_search_service
from app.core.constants import DEFAULT_SEARCH_LIMIT, MAX_SEARCH_LIMIT
from app.schemas.search import SearchResponse
from app.services.search_service import SearchService


router = APIRouter(
    prefix="/search",
    tags=["Search"],
)


@router.get(
    "/",
    response_model=SearchResponse,
)
def search(
    q: str = Query(
        min_length=1,
    ),
    limit: int = Query(
        default=DEFAULT_SEARCH_LIMIT,
        ge=1,
        le=MAX_SEARCH_LIMIT,
    ),
    service: SearchService = Depends(get_search_service),
) -> SearchResponse:
    return service.search(
        query=q,
        limit=limit,
    )
