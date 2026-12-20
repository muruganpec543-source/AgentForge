
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import User, ChatMessage
from app.api.deps import get_current_user
from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    MessageResponse,
)
from app.agents.graph import run_agent
from app.core.config import settings


router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("/", response_model=ChatResponse)
async def chat(
    data: ChatRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        previous_messages = (
            db.query(ChatMessage)
            .filter(ChatMessage.user_id == current_user.id)
            .order_by(ChatMessage.created_at.desc())
            .limit(10)
            .all()
        )

        history = [
            {"role": item.role, "content": item.content}
            for item in reversed(previous_messages)
        ]

        reply = await run_agent(
            message=data.message,
            history=history,
        )

        user_message = ChatMessage(
            user_id=current_user.id,
            role="user",
            content=data.message,
        )

        assistant_message = ChatMessage(
            user_id=current_user.id,
            role="assistant",
            content=reply,
        )

        db.add_all([user_message, assistant_message])
        db.commit()

        return ChatResponse(
            reply=reply,
            model=settings.gemini_model,
        )

    except Exception as exc:
        db.rollback()
        print(f"Chat error: {exc}")

        raise HTTPException(
            status_code=502,
            detail="The AI service could not complete your request.",
        )


@router.get("/history", response_model=list[MessageResponse])
def chat_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(ChatMessage)
        .filter(ChatMessage.user_id == current_user.id)
        .order_by(ChatMessage.created_at.asc())
        .limit(200)
        .all()
    )

