from sqlalchemy import Column, Integer, String, Text
from app.users.database import Base

class Movie(Base):
    __tablename__ = "movies"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    poster_url = Column(String, nullable=False)
    banner_url = Column(String, nullable=False)
    video_url = Column(String, nullable=False)
    genre = Column(String, nullable=False)
    year = Column(Integer, nullable=False)
    rating = Column(String, nullable=False)
