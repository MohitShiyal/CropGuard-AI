import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DB_PATH = os.path.join(BASE_DIR, "cropguard.db")
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{DEFAULT_DB_PATH}")

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    """Dependency that provides a database session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    """Create all database tables on application startup and ensure default accounts."""
    try:
        from . import models
        from .auth import hash_password
    except ImportError:
        import models
        from auth import hash_password
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        defaults = [
            ("gandhiraseshk30@gmail.com", "rasesh123", "Rasesh Gandhi", "Nashik, Maharashtra"),
            ("sneha3kh21@gmail.com", "sneha123", "Sneha Gandhi", "Nashik, Maharashtra"),
            ("ramesh@example.com", "password123", "Ramesh Patel", "Nashik, Maharashtra"),
            ("suresh@example.com", "password123", "Suresh Kumar", "Nashik, Maharashtra"),
        ]
        import uuid
        for email, pwd, name, loc in defaults:
            u = db.query(models.User).filter(models.User.email == email).first()
            if not u:
                u = models.User(
                    id=str(uuid.uuid4()),
                    name=name,
                    email=email,
                    password_hash=hash_password(pwd),
                    location_name=loc,
                    latitude=19.9975,
                    longitude=73.7898,
                    main_crop="Tomato"
                )
                db.add(u)
            else:
                u.password_hash = hash_password(pwd)
        db.commit()
    except Exception:
        db.rollback()
    finally:
        db.close()
