from typing import Annotated

from fastapi import Depends, FastAPI
from sqlalchemy import text
from sqlalchemy.orm import Session

from db import get_session

app = FastAPI()


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/health/db")
def health_db(session: Annotated[Session, Depends(get_session)]):
    now = session.execute(text("SELECT now()")).scalar_one()
    return {"status": "ok", "db_time": now}