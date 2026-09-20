from typing import Generator

import jwt
from fastapi import Depends, HTTPException, Query, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.constants import (
    DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
    QUOTE_SORT_FIELDS,
)
from app.core.security import decode_access_token
from app.db.session import SessionLocal

from app.models.user import User
from app.schemas.filters import QuoteFilters
from app.schemas.pagination import PaginationParams
from app.schemas.sorting import SortParams
from app.services.author_service import AuthorService
from app.services.book_service import BookService
from app.services.event_service import EventService
from app.services.idea_service import IdeaService
from app.services.quote_service import QuoteService
from app.services.school_service import SchoolService
from app.services.search_service import SearchService
from app.services.story_service import StoryService
from app.services.theme_service import ThemeService
from app.services.user_service import UserService
from app.utils.sorting import parse_sort_value

_bearer = HTTPBearer(auto_error=False)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


def get_author_service(
    db: Session = Depends(get_db),
) -> AuthorService:
    return AuthorService(db)


def get_quote_service(
    db: Session = Depends(get_db),
) -> QuoteService:
    return QuoteService(db)


def get_theme_service(
    db: Session = Depends(get_db),
) -> ThemeService:
    return ThemeService(db)


def get_school_service(
    db: Session = Depends(get_db),
) -> SchoolService:
    return SchoolService(db)


def get_search_service(
    db: Session = Depends(get_db),
) -> SearchService:
    return SearchService(db)


def get_user_service(
    db: Session = Depends(get_db),
) -> UserService:
    return UserService(db)


def get_idea_service(
    db: Session = Depends(get_db),
) -> IdeaService:
    return IdeaService(db)


def get_book_service(
    db: Session = Depends(get_db),
) -> BookService:
    return BookService(db)


def get_story_service(
    db: Session = Depends(get_db),
) -> StoryService:
    return StoryService(db)


def get_event_service(
    db: Session = Depends(get_db),
) -> EventService:
    return EventService(db)


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer),
    user_service: UserService = Depends(get_user_service),
) -> User:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )
    try:
        user_id = int(decode_access_token(credentials.credentials))
    except (jwt.InvalidTokenError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = user_service.get_by_id(user_id)
    if user is None or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive",
        )
    return user


def get_optional_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer),
    user_service: UserService = Depends(get_user_service),
) -> User | None:
    """Like get_current_user but returns None instead of 401 for unauthenticated requests."""
    if credentials is None:
        return None
    try:
        user_id = int(decode_access_token(credentials.credentials))
        user = user_service.get_by_id(user_id)
        return user if (user and user.is_active) else None
    except (jwt.InvalidTokenError, ValueError):
        return None


def get_pagination_params(
    page: int = Query(
        default=1,
        ge=1,
    ),
    size: int = Query(
        default=DEFAULT_PAGE_SIZE,
        ge=1,
        le=MAX_PAGE_SIZE,
    ),
) -> PaginationParams:
    return PaginationParams(
        page=page,
        size=size,
    )


def get_quote_filters(
    author: str | None = Query(
        default=None,
    ),
    theme: str | None = Query(
        default=None,
    ),
    language: str | None = Query(
        default=None,
    ),
    verified: bool | None = Query(
        default=None,
    ),
) -> QuoteFilters:
    return QuoteFilters(
        author=author,
        theme=theme,
        language=language,
        verified=verified,
    )


def get_quote_sorting(
    sort: str | None = Query(
        default=None,
    ),
) -> SortParams:
    try:
        return parse_sort_value(
            sort,
            QUOTE_SORT_FIELDS,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
