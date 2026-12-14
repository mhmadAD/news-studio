#الاتصال بقاعدة البيانات وإنشاء الجداول وإدارة الجلسات
import os
from dotenv import load_dotenv
from sqlmodel import SQLModel, Session, create_engine
from models import Article

load_dotenv()

database_url = os.environ["DATABASE_URL"]

engine = create_engine(
    database_url,
    pool_pre_ping=True
)


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)


def get_session():
    with Session(engine) as session:
        yield session