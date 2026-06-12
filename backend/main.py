import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes import auth, chat, conversations, stats
from app.ai_model import ai_service

Base.metadata.create_all(bind=engine)
app = FastAPI(title="NeuroChat AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, tags=["Auth"])
app.include_router(chat.router, tags=["Chat"])
app.include_router(conversations.router, tags=["Conversations"])
app.include_router(stats.router, tags=["Stats"])

@app.on_event("startup")
def startup_event():
    ai_service.load_model()

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)