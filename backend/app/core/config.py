from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "RSA OS Pilot Academy API"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "rsa_os_secret_key_pilot_academy_2026_super_secure"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60  # 1 hour
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    ALGORITHM: str = "HS256"
    
    # SQLite async database file in backend root (production uses PostgreSQL container)
    DATABASE_URL: str = "sqlite+aiosqlite:///C:/Users/LENOVO/Desktop/ERP+CRM/backend/rsa_os.db"
    
    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
    ]

    class Config:
        case_sensitive = True

settings = Settings()
