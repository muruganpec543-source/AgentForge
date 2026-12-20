
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AgentForge"
    debug: bool = True

    gemini_api_key: str
    gemini_model: str = "gemini-2.5-flash"

    database_url: str = "sqlite:///./agentforge.db"

    secret_key: str
    access_token_expire_minutes: int = 1440

    frontend_url: str = "http://localhost:3000"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
