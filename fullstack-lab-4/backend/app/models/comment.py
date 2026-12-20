from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text, func
from app.db.session import Base


class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(Text, nullable=False)
    sentiment = Column(String(20), nullable=False)  # 'positive' или 'negative'
    category = Column(String(20), nullable=False, default="general")  # 'staff', 'speed', 'quality', 'general'
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)