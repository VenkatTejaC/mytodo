from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .db import Base, engine
from .routes import todos

# Create database tables at startup.
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Todo API", version="1.0.0")

# Allow frontend access; tighten origins in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(todos.router, prefix="/api/v1")


@app.get("/health")
def health_check():
    return {"status": "ok"}
