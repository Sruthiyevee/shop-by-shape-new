import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Determine database path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data_dir = os.path.join(backend_dir, "data")
os.makedirs(data_dir, exist_ok=True)

db_file = os.path.join(data_dir, "shop_by_shape.db")
default_db_url = f"sqlite:///{db_file}"

DATABASE_URL = os.getenv("DATABASE_URL", default_db_url)
# Render/Python 3.14 compatibility: use psycopg3 (postgresql+psycopg://)
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql+psycopg://", 1)
elif DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)
# Ensure parent directory exists for any SQLite file URL
if DATABASE_URL.startswith("sqlite:///") and DATABASE_URL != "sqlite:///:memory:":
    sqlite_path = DATABASE_URL.replace("sqlite:///", "", 1)
    parent_dir = os.path.dirname(os.path.abspath(sqlite_path))
    if parent_dir:
        os.makedirs(parent_dir, exist_ok=True)

# SQLite connect arguments
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    """FastAPI dependency to provide a database session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
