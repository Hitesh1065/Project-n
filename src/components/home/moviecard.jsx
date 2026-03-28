// src/components/home/MovieCard.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildAssetUrl } from "../../utils/api";
import HoverPreview from "./HoverPreview";
import "./movieCard.css";

const MovieCard = ({ movie }) => {
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  let hoverTimer;

  const handleMouseEnter = () => {
    hoverTimer = setTimeout(() => {
      setShowPreview(true);
    }, 600);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimer);
    setShowPreview(false);
  };

  return (
    <div
      className={`movieCard ${showPreview ? "movieCard--active" : ""}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate(`/watch/${movie.id}`)}
    >
      {!showPreview && (
        <img src={buildAssetUrl(movie.poster_url)} alt={movie.title} />
      )}

      {showPreview && (
        <HoverPreview videoSrc={buildAssetUrl(movie.video_url)} />
      )}
    </div>
  );
};

export default MovieCard;