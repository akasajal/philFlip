from datetime import datetime

from pydantic import BaseModel, ConfigDict


class SchoolBase(BaseModel):
    slug: str
    name: str
    description: str | None = None


class SchoolCreate(SchoolBase):
    pass


class SchoolUpdate(BaseModel):
    slug: str | None = None
    name: str | None = None
    description: str | None = None


class SchoolSummary(BaseModel):
    id: int
    slug: str
    name: str

    model_config = ConfigDict(
        from_attributes=True,
    )


class SchoolResponse(SchoolBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )
