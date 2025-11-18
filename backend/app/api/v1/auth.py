from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from datetime import timedelta

from app.core.security import verify_password, get_password_hash, create_access_token
from app.core.config import settings

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

# Demo user database (in production, use real database)
demo_users = {}

def get_demo_users():
    """Initialize and return demo users (lazy initialization to avoid bcrypt issues at import time)"""
    if not demo_users:
        demo_users["demo@example.com"] = {
            "email": "demo@example.com",
            "hashed_password": get_password_hash("demo123"),
            "id": "demo_user_1",
            "name": "Demo User"
        }
    return demo_users

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str

class Token(BaseModel):
    access_token: str
    token_type: str

@router.post("/register", response_model=UserResponse)
async def register(user_data: UserCreate):
    """Register a new user"""
    users = get_demo_users()
    if user_data.email in users:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Create user (in production, save to database)
    users = get_demo_users()
    user_id = f"user_{len(users) + 1}"
    users[user_data.email] = {
        "email": user_data.email,
        "hashed_password": get_password_hash(user_data.password),
        "id": user_id,
        "name": user_data.name
    }
    
    return {
        "id": user_id,
        "email": user_data.email,
        "name": user_data.name
    }

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """Login and get access token"""
    users = get_demo_users()
    user = users.get(form_data.username)
    
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(
        data={"sub": user["email"], "email": user["email"]},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=UserResponse)
async def get_current_user(token: str = Depends(oauth2_scheme)):
    """Get current user info"""
    from app.core.security import decode_access_token
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    email = payload.get("sub")
    users = get_demo_users()
    user = users.get(email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": user["id"],
        "email": user["email"],
        "name": user["name"]
    }

