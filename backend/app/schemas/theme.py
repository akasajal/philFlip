from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ThemeBase(BaseModel):
    slug: str
    name: str
    description: str | None = None


class ThemeCreate(ThemeBase):
    pass


class ThemeUpdate(BaseModel):
    slug: str | None = None
    name: str | None = None
    description: str | None = None


class ThemeSummary(BaseModel):
    id: int
    slug: str
    name: str

    model_config = ConfigDict(
        from_attributes=True,
    )


class ThemeResponse(ThemeBase):
    id: int

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )