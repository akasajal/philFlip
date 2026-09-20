from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.api.v1.auth import router as auth_router
from app.api.v1.authors import router as author_router
from app.api.v1.books import router as book_router
from app.api.v1.events import router as event_router
from app.api.v1.ideas import router as idea_router
from app.api.v1.quotes import router as quote_router
from app.api.v1.schools import router as school_router
from app.api.v1.search import router as search_router
from app.api.v1.stories import router as story_router
from app.api.v1.themes import router as theme_router

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": f"Welcome to {settings.app_name}"}


app.include_router(auth_router, prefix="/api/v1")
app.include_router(author_router, prefix="/api/v1")
app.include_router(book_router, prefix="/api/v1")
app.include_router(event_router, prefix="/api/v1")
app.include_router(idea_router, prefix="/api/v1")
app.include_router(quote_router, prefix="/api/v1")
app.include_router(theme_router, prefix="/api/v1")
app.include_router(school_router, prefix="/api/v1")
app.include_router(search_router, prefix="/api/v1")
app.include_router(story_router, prefix="/api/v1")
