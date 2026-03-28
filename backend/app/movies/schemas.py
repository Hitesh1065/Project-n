from pydantic import BaseModel

class MovieCreate(BaseModel):
    title: str
    description: str
    poster_url: str
    banner_url: str
    video_url: str
    genre: str
    year: int
    rating: str
    
class MovieResponse(BaseModel):
    id: int
    title: str
    description: str
    poster_url: str
    banner_url: str
    video_url: str
    genre: str
    year: int
    rating: str

    class Config:
        from_attributes = True
