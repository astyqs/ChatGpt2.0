from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from jose import JWTError, jwt

from ..database import get_db
from ..models import Chat, Conversation, User

# Настройки JWT (строго как в auth.py)
SECRET_KEY = "your-secret-key-keep-it-secret"
ALGORITHM = "HS256"

router = APIRouter()

# Рабочая проверка токена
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

@router.get("/stats")
def get_user_stats(current_user: User = Depends(get_current_user_local), db: Session = Depends(get_db)):
    # Считаем количество диалогов пользователя
    total_conversations = db.query(Conversation).filter(Conversation.user_id == current_user.id).count()
    
    # Считаем количество отправленных сообщений
    total_messages = db.query(Chat).filter(Chat.user_id == current_user.id).count()
    
    return {
        "total_conversations": total_conversations,
        "total_messages": total_messages,
        "status": "success"
    }