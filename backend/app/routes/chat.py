from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List, Optional
from jose import JWTError, jwt

from ..database import get_db
from ..models import Chat, Conversation, User
from ..schemas import ChatRequest, ChatResponse
from ..ai_model import ai_service

# Настройки JWT (должны совпадать с auth.py)
SECRET_KEY = "your-secret-key-keep-it-secret"
ALGORITHM = "HS256"

router = APIRouter()

# Локальная замена get_current_user, которая точно расшифрует наш новый токен
def get_current_user_local(authorization: str = Header(None), db: Session = Depends(get_db)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")
    
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")
        
    user = db.query(User).filter(User.username == username).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

@router.post("/chat", response_model=ChatResponse)
def handle_chat(payload: ChatRequest, current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    if not payload.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
        
    conv_id = payload.conversation_id
    if not conv_id:
        new_conv = Conversation(user_id=current_user.id, title=payload.message[:30])
        db.add(new_conv)
        db.commit()
        db.refresh(new_conv)
        conv_id = new_conv.id
    
    ai_response, confidence = ai_service.generate_response(payload.message)
    
    chat_log = Chat(
        user_id=current_user.id,
        conversation_id=conv_id,
        title=payload.message[:30],
        message=payload.message,
        ai_response=ai_response,
        confidence=confidence
    )
    db.add(chat_log)
    db.commit()
    db.refresh(chat_log)
    return chat_log

@router.get("/history/{conversation_id}", response_model=List[ChatResponse])
def get_conversation_history(conversation_id: int, current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    return db.query(Chat).filter(Chat.user_id == current_user.id, Chat.conversation_id == conversation_id).order_by(Chat.created_at.asc()).all()