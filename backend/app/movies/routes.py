from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.users.database import get_db
from app.movies.models import Movie
from app.movies.schemas import MovieResponse
from app.auth.dependencies import get_current_user
from app.auth.models import User

router = APIRouter(
    prefix="/movies",
    tags=["Movies"]
)


# 🔐 Get All Movies (Protected)
@router.get("/", response_model=List[MovieResponse])
def get_movies(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    movies = db.query(Movie).all()
    return movies


# 🔐 Get Single Movie (Protected)
@router.get("/{movie_id}", response_model=MovieResponse)
def get_movie(
    movie_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()

    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")

    return movie

from app.movies.schemas import MovieCreate
from fastapi import status


# 🎬 Create Movie (Protected)
@router.post("/", response_model=MovieResponse)
def create_movie(
    movie: MovieCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")

    new_movie = Movie(**movie.dict())
    db.add(new_movie)
    db.commit()
    db.refresh(new_movie)

    return new_movie

@router.put("/{movie_id}", response_model=MovieResponse)
def update_movie(
    movie_id: int,
    updated_data: MovieCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 🔐 Admin check
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")

    movie = db.query(Movie).filter(Movie.id == movie_id).first()

    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")

    # 🔄 Update fields
    movie.title = updated_data.title
    movie.description = updated_data.description
    movie.poster_url = updated_data.poster_url
    movie.banner_url = updated_data.banner_url
    movie.video_url = updated_data.video_url
    movie.genre = updated_data.genre
    movie.year = updated_data.year
    movie.rating = updated_data.rating

    db.commit()
    db.refresh(movie)

    return movie