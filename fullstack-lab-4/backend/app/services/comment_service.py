from sqlalchemy.orm import Session
from app.models.comment import Comment
from app.schemas.comment import CommentCreate, CommentUpdate
from app.services.classifier import classify_comment


def get_comments_by_user(db: Session, user_id: int) -> list[Comment]:
    return (
        db.query(Comment)
        .filter(Comment.user_id == user_id)
        .order_by(Comment.created_at.desc())
        .all()
    )


def get_comment_by_id(db: Session, comment_id: int) -> Comment | None:
    return db.query(Comment).filter(Comment.id == comment_id).first()


def create_comment(db: Session, data: CommentCreate, user_id: int) -> Comment:
    result = classify_comment(data.text)
    db_comment = Comment(
        text=data.text,
        sentiment=result["sentiment"],
        category=result["category"],
        user_id=user_id,
    )
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    return db_comment


def update_comment(db: Session, comment: Comment, data: CommentUpdate) -> Comment:
    result = classify_comment(data.text)
    comment.text = data.text
    comment.sentiment = result["sentiment"]
    comment.category = result["category"]
    db.commit()
    db.refresh(comment)
    return comment


def delete_comment(db: Session, comment: Comment) -> None:
    db.delete(comment)
    db.commit()