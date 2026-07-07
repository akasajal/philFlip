from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.security import hash_password, verify_password
from app.models.bookmark import Bookmark
from app.models.quote import Quote
from app.models.user import User
from app.schemas.auth import UserRegister


class UserService:
    def __init__(self, db: Session) -> None:
        self.db = db

    # ------------------------------------------------------------------
    # Auth
    # ------------------------------------------------------------------

    def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email.lower())
        return self.db.scalar(stmt)

    def get_by_id(self, user_id: int) -> User | None:
        stmt = select(User).where(User.id == user_id)
        return self.db.scalar(stmt)

    def register(self, payload: UserRegister) -> User:
        user = User(
            email=payload.email.lower(),
            hashed_password=hash_password(payload.password),
            display_name=payload.display_name,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def authenticate(self, email: str, password: str) -> User | None:
        user = self.get_by_email(email)
        if user is None or not user.is_active:
            return None
        if not verify_password(password, user.hashed_password):
            return None
        return user

    # ------------------------------------------------------------------
    # Bookmarks
    # ------------------------------------------------------------------

    def get_bookmarks(self, user_id: int) -> list[Bookmark]:
        stmt = (
            select(Bookmark)
            .where(Bookmark.user_id == user_id)
            .order_by(Bookmark.created_at.desc())
        )
        return list(self.db.scalars(stmt).all())

    def get_bookmark(self, user_id: int, quote_id: int) -> Bookmark | None:
        stmt = select(Bookmark).where(
            Bookmark.user_id == user_id,
            Bookmark.quote_id == quote_id,
        )
        return self.db.scalar(stmt)

    def quote_exists(self, quote_id: int) -> bool:
        stmt = select(Quote.id).where(Quote.id == quote_id)
        return self.db.scalar(stmt) is not None

    def add_bookmark(self, user_id: int, quote_id: int) -> Bookmark:
        bookmark = Bookmark(user_id=user_id, quote_id=quote_id)
        self.db.add(bookmark)
        self.db.commit()
        self.db.refresh(bookmark)
        return bookmark

    def remove_bookmark(self, user_id: int, quote_id: int) -> bool:
        bookmark = self.get_bookmark(user_id, quote_id)
        if bookmark is None:
            return False
        self.db.delete(bookmark)
        self.db.commit()
        return True

    def get_bookmarked_quotes(self, user_id: int) -> list[Quote]:
        """Return quotes the user has bookmarked, most-recently-bookmarked first."""
        stmt = (
            select(Quote)
            .join(Bookmark, Bookmark.quote_id == Quote.id)
            .where(Bookmark.user_id == user_id)
            .options(selectinload(Quote.author))
            .order_by(Bookmark.created_at.desc())
        )
        return list(self.db.scalars(stmt).all())
