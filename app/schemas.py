from pydantic import BaseModel
from pydantic.config import ConfigDict


class TodoBase(BaseModel):
    title: str
    description: str | None = None
    completed: bool = False


class TodoCreate(TodoBase):
    """Schema for creating a todo."""


class TodoUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    completed: bool | None = None


class TodoOut(TodoBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
