from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.users.database import Base, engine
from app.auth.routes import router as auth_router
from app.movies import models as movie_models
from app.movies.routes import router as movies_router
from fastapi.staticfiles import StaticFiles
import os


app = FastAPI(title="Project N Backend")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app.mount(
    "/images",
    StaticFiles(directory=os.path.join(BASE_DIR, "../public/images")),
    name="images"
)

# ✅ Updated CORS for Vite
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(auth_router)
app.include_router(movies_router)

@app.get("/")
def root():
    return {"status": "Project N Backend Running"}
