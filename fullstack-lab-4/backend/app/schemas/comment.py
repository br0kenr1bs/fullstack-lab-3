from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, Field

SentimentType = Literal["positive", "negative"]
CategoryType = Literal["staff", "speed", "quality", "general"]


class CommentCreate(BaseModel):
    text: str = Field(..., min_length=3, max_length=2000, description="Текст отзыва")


class CommentUpdate(BaseModel):
    text: str = Field(..., min_length=3, max_length=2000, description="Обновлённый текст отзыва")


class CommentResponse(BaseModel):
    id: int
    text: str
    sentiment: SentimentType
    category: CategoryType
    created_at: Optional[datetime] = None
    user_id: Optional[int] = None

    class Config:
        from_attributes = True