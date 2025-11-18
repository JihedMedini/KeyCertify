from pydantic_settings import BaseSettings
from typing import Optional, List
from pydantic import model_validator

class Settings(BaseSettings):
    # Server
    HOST: str = "localhost"
    PORT: int = 8000
    ENVIRONMENT: str = "development"
    
    # Database
    DATABASE_URL: Optional[str] = None
    
    # Security
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # OCR
    TESSERACT_CMD_PATH: Optional[str] = None
    OCR_LANGUAGES: str = "fra+eng"
    POPPLER_PATH: Optional[str] = None  # Path to poppler bin directory for PDF processing
    
    # AI
    OPENAI_API_KEY: Optional[str] = None
    USE_AI_ANALYSIS: bool = True
    
    # File Upload
    MAX_FILE_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_EXTENSIONS: str = "pdf,png,jpg,jpeg,tiff"  # Store as string to avoid JSON parsing
    
    # Storage
    UPLOAD_DIR: str = "./uploads"
    PROCESSED_DIR: str = "./processed"
    
    @model_validator(mode='after')
    def parse_allowed_extensions(self):
        """Convert ALLOWED_EXTENSIONS string to list if needed"""
        if isinstance(self.ALLOWED_EXTENSIONS, str):
            # Store as string but provide list access via property
            return self
        return self
    
    @property
    def allowed_extensions_list(self) -> List[str]:
        """Get allowed extensions as a list"""
        if isinstance(self.ALLOWED_EXTENSIONS, list):
            return self.ALLOWED_EXTENSIONS
        return [ext.strip() for ext in self.ALLOWED_EXTENSIONS.split(',')]
    
    def __getitem__(self, key):
        """Allow dict-like access for backward compatibility"""
        if key == 'ALLOWED_EXTENSIONS':
            return self.allowed_extensions_list
        return getattr(self, key)
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()

