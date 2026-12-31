import os
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from jose import JWTError, jwt
from pydantic import BaseModel, EmailStr
from pwdlib import PasswordHash
from sqlalchemy import select, text
from sqlalchemy.orm import Session

from app.database import Base, SessionLocal, engine
from app.models import User

password_hash = PasswordHash.recommended()
session_cookie_name = "inventory_session"
session_lifetime_seconds = 60 * 60 * 8


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Medical Inventory API", lifespan=lifespan)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


def get_db():
    with SessionLocal() as database:
        yield database


DatabaseSession = Annotated[Session, Depends(get_db)]


def serialize_user(user: User) -> dict[str, str | bool]:
    return {
        "name": user.name,
        "email": user.email,
        "is_account_manager": user.is_account_manager,
    }


def current_user(request: Request, database: DatabaseSession) -> User:
    token = request.cookies.get(session_cookie_name)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sign in required")

    try:
        claims = jwt.decode(token, os.environ["JWT_SECRET_KEY"], algorithms=["HS256"])
        user_id = int(claims["sub"])
    except (JWTError, KeyError, TypeError, ValueError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sign in required") from None

    user = database.scalar(select(User).where(User.id == user_id, User.is_active.is_(True)))
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sign in required")
    return user


@app.get("/api/health")
def health(database: DatabaseSession) -> dict[str, str]:
    database.execute(text("SELECT 1"))
    return {"status": "ok"}


@app.post("/api/auth/login")
def login(credentials: LoginRequest, response: Response, database: DatabaseSession) -> dict[str, str | bool]:
    normalized_email = str(credentials.email).strip().lower()
    user = database.scalar(select(User).where(User.email == normalized_email))
    if user is None or not user.is_active or not password_hash.verify(credentials.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Email or password is incorrect")

    expires_at = datetime.now(timezone.utc) + timedelta(seconds=session_lifetime_seconds)
    token = jwt.encode(
        {"sub": str(user.id), "exp": expires_at},
        os.environ["JWT_SECRET_KEY"],
        algorithm="HS256",
    )
    response.set_cookie(
        session_cookie_name,
        token,
        max_age=session_lifetime_seconds,
        httponly=True,
        secure=False,
        samesite="lax",
        path="/",
    )
    return serialize_user(user)


@app.get("/api/auth/me")
def me(request: Request, database: DatabaseSession) -> dict[str, str | bool]:
    return serialize_user(current_user(request, database))


@app.post("/api/auth/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(response: Response) -> Response:
    response.delete_cookie(session_cookie_name, httponly=True, samesite="lax", path="/")
    return response