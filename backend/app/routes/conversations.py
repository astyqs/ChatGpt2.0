from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List
from jose import JWTError, jwt

from ..database import get_db
from ..models import Conversation, User
from ..schemas import ConversationCreate, ConversationResponse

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

@router.post("/conversations", response_model=ConversationResponse)
def create_conversation(data: ConversationCreate, current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    conv = Conversation(user_id=current_user.id, title=data.title)
    db.add(conv)
    db.commit()
    db.refresh(conv)
    return conv

@router.get("/conversations", response_model=List[ConversationResponse])
def get_conversations(current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    return db.query(Conversation).filter(Conversation.user_id == current_user.id).order_by(Conversation.updated_at.desc()).all()

@router.delete("/conversations/{id}")
def delete_conversation(id: int, current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    conv = db.query(Conversation).filter(Conversation.id == id, Conversation.user_id == current_user.id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(conv)
    db.commit()
    return {"status": "success"}