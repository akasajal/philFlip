from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status,
)

from app.api.deps import (
    get_pagination_params,
    get_quote_filters,
    get_quote_service,
    get_quote_sorting,
    get_theme_service,
)
from app.schemas.filters import QuoteFilters
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.schemas.quote import (
    QuoteCreate,
    QuoteResponse,
    QuoteUpdate,
)
from app.schemas.sorting import SortParams
from app.services.quote_service import QuoteService
from app.services.theme_service import ThemeService
from app.utils.pagination import build_paginated_response


router = APIRouter(
    prefix="/quotes",
    tags=["Quotes"],
)


@router.get(
    "/",
    response_model=PaginatedResponse[QuoteResponse],
)
def get_quotes(
    pagination: PaginationParams = Depends(get_pagination_params),
    filters: QuoteFilters = Depends(get_quote_filters),
    sorting: SortParams = Depends(get_quote_sorting),
    service: QuoteService = Depends(get_quote_service),
):
    page = service.get_paginated(
        page=pagination.page,
        size=pagination.size,
        filters=filters,
        sorting=sorting,
    )

    return build_paginated_response(
        page,
        pagination,
    )


@router.get(
    "/random",
    response_model=QuoteResponse,
)
def get_random_quote(
    service: QuoteService = Depends(get_quote_service),
):
    quote = service.get_random()

    if quote is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    return quote


@router.get(
    "/{slug}/related",
    response_model=list[QuoteResponse],
)
def get_related_quotes(
    slug: str,
    service: QuoteService = Depends(get_quote_service),
):
    quotes = service.get_related_by_slug(slug)

    if quotes is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    return quotes


@router.get(
    "/{slug}",
    response_model=QuoteResponse,
)
def get_quote(
    slug: str,
    service: QuoteService = Depends(get_quote_service),
):
    quote = service.get_by_slug(slug)

    if quote is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    return quote


@router.post(
    "/",
    response_model=QuoteResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_quote(
    data: QuoteCreate,
    service: QuoteService = Depends(get_quote_service),
):
    return service.create(data)


@router.patch(
    "/{slug}",
    response_model=QuoteResponse,
)
def update_quote(
    slug: str,
    data: QuoteUpdate,
    service: QuoteService = Depends(get_quote_service),
):
    quote = service.get_by_slug(slug)

    if quote is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    return service.update(
        quote,
        data,
    )


@router.delete(
    "/{slug}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_quote(
    slug: str,
    service: QuoteService = Depends(get_quote_service),
):
    quote = service.get_by_slug(slug)

    if quote is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    service.delete(quote)

    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post(
    "/{quote_slug}/themes/{theme_slug}",
    response_model=QuoteResponse,
)
def add_theme_to_quote(
    quote_slug: str,
    theme_slug: str,
    quote_service: QuoteService = Depends(get_quote_service),
    theme_service: ThemeService = Depends(get_theme_service),
):
    quote = quote_service.get_by_slug(quote_slug)

    if quote is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quote not found.",
        )

    theme = theme_service.get_by_slug(theme_slug)

    if theme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Theme not found.",
        )

    return quote_service.add_theme(
        quote,
        theme,
    )
