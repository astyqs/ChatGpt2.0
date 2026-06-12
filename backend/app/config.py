from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str = "SUPER_SECRET_DYNAMIC_KEY_NEURO_CHAT_2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    AI_MODEL_NAME: str = "microsoft/DialoGPT-medium"

    class Config:
        env_file = ".env"

settings = Settings()