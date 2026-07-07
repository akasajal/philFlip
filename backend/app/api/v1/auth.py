from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import (
    get_current_user,
    get_user_service,
)
from app.core.security import create_access_token
from app.models.user import User
from app.schemas.auth import (
    BookmarkOut,
    TokenOut,
    UserLogin,
    UserOut,
    UserRegister,
)
from app.schemas.quote import QuoteSummary
from app.services.user_service import UserService

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post(
    "/register",
    response_model=TokenOut,
    status_code=status.HTTP_201_CREATED,
)
def register(
    payload: UserRegister,
    user_service: UserService = Depends(get_user_service),
) -> TokenOut:
    if user_service.get_by_email(payload.email):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )
    user = user_service.register(payload)
    return TokenOut(
        access_token=create_access_token(user.id),
        user=UserOut.model_validate(user),
    )


@router.post("/login", response_model=TokenOut)
def login(
    payload: UserLogin,
    user_service: UserService = Depends(get_user_service),
) -> TokenOut:
    user = user_service.authenticate(payload.email, payload.password)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    return TokenOut(
        access_token=create_access_token(user.id),
        user=UserOut.model_validate(user),
    )


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)) -> UserOut:
    return UserOut.model_validate(current_user)


# ------------------------------------------------------------------
# Bookmarks
# ------------------------------------------------------------------


@router.get("/bookmarks", response_model=list[BookmarkOut])
def list_bookmarks(
    current_user: User = Depends(get_current_user),
    user_service: UserService = Depends(get_user_service),
) -> list[BookmarkOut]:
    bookmarks = user_service.get_bookmarks(current_user.id)
    return [BookmarkOut.model_validate(b) for b in bookmarks]


@router.get("/bookmarks/quotes", response_model=list[QuoteSummary])
def list_bookmarked_quotes(
    current_user: User = Depends(get_current_user),
    user_service: UserService = Depends(get_user_service),
) -> list[QuoteSummary]:
    quotes = user_service.get_bookmarked_quotes(current_user.id)
    return [QuoteSummary.model_validate(q) for q in quotes]


@router.put("/bookmarks/{quote_id}", response_model=BookmarkOut, status_code=201)
def add_bookmark(
    quote_id: int,
    current_user: User = Depends(get_current_user),
    user_service: UserService = Depends(get_user_service),
) -> BookmarkOut:
    if not user_service.quote_exists(quote_id):
        raise HTTPException(status_code=404, detail="Quote not found")

    existing = user_service.get_bookmark(current_user.id, quote_id)
    if existing:
        return BookmarkOut.model_validate(existing)

    bookmark = user_service.add_bookmark(current_user.id, quote_id)
    return BookmarkOut.model_validate(bookmark)


@router.delete("/bookmarks/{quote_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_bookmark(
    quote_id: int,
    current_user: User = Depends(get_current_user),
    user_service: UserService = Depends(get_user_service),
) -> None:
    removed = user_service.remove_bookmark(current_user.id, quote_id)
    if not removed:
        raise HTTPException(status_code=404, detail="Bookmark not found")
