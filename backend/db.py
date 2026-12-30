from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from config import settings

url = settings.database_url.replace("postgresql://", "postgresql+psycopg://", 1)
engine = create_engine(url, pool_pre_ping=True)


def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session