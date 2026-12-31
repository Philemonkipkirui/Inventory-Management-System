import os
import sys

from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from pydantic import EmailStr, TypeAdapter, ValidationError

from app.database import Base, SessionLocal, engine
from app.main import password_hash
from app.models import User

email_adapter = TypeAdapter(EmailStr)


def bootstrap_first_account_manager() -> None:
    raw_email = os.getenv("BOOTSTRAP_EMAIL", "").strip()
    name = os.getenv("BOOTSTRAP_NAME", "").strip()
    password = os.getenv("BOOTSTRAP_PASSWORD", "")
    if not raw_email or not name or len(password) < 12:
        raise SystemExit(
            "Set BOOTSTRAP_EMAIL, BOOTSTRAP_NAME, and a BOOTSTRAP_PASSWORD of at least 12 characters."
        )
    try:
        email = str(email_adapter.validate_python(raw_email)).lower()
    except ValidationError:
        raise SystemExit("BOOTSTRAP_EMAIL must be a valid email address.") from None

    Base.metadata.create_all(bind=engine)
    try:
        with SessionLocal.begin() as database:
            existing_users = database.scalar(select(func.count()).select_from(User))
            if existing_users:
                raise SystemExit("Bootstrap refused: a User account already exists.")

            database.add(
                User(
                    name=name,
                    email=email,
                    password_hash=password_hash.hash(password),
                    is_account_manager=True,
                    is_active=True,
                )
            )
    except IntegrityError:
        raise SystemExit("Bootstrap refused: an account was created concurrently or the email is already in use.") from None

    print(f"Created the first Account Manager: {email}")


if __name__ == "__main__":
    try:
        bootstrap_first_account_manager()
    except SystemExit as error:
        print(error, file=sys.stderr)
        raise