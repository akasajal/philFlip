from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from app.api.deps import get_pagination_params, get_school_service
from app.schemas.pagination import PaginatedResponse, PaginationParams
from app.schemas.school import (
    SchoolCreate,
    SchoolResponse,
)
from app.services.school_service import SchoolService
from app.utils.pagination import build_paginated_response

router = APIRouter(
    prefix="/schools",
    tags=["Schools"],
)


@router.get(
    "/",
    response_model=PaginatedResponse[SchoolResponse],
)
def get_schools(
    pagination: PaginationParams = Depends(get_pagination_params),
    service: SchoolService = Depends(get_school_service),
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
    response_model=SchoolResponse,
)
def get_school(
    slug: str,
    service: SchoolService = Depends(get_school_service),
):
    school = service.get_by_slug(slug)

    if school is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="School not found.",
        )

    return school


@router.post(
    "/",
    response_model=SchoolResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_school(
    data: SchoolCreate,
    service: SchoolService = Depends(get_school_service),
):
    return service.create(data)
