from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.api.generate import router as generate_router
from app.api.history import router as history_router
from app.api.dashboard import router as dashboard_router
from app.api.workspace import router as workspace_router


app = FastAPI(
    title="Datapoch AI Business OS",
    version="1.0.0"
)
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate_router)
app.include_router(history_router)
app.include_router(dashboard_router, prefix="/api")
app.include_router(workspace_router, prefix="/api")


@app.get("/")
def root():
    return {
        "status": "running",
        "project": "Datapoch AI Business OS"
    }