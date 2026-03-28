import { useNavigate } from "react-router-dom";
import { buildAssetUrl } from "../../utils/api";
import "./herobanner.css";

const HeroBanner = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) return null;

  return (
    <header
      className="heroBanner"
      style={{
        backgroundImage: `url(${buildAssetUrl(movie.banner_url)})`,
      }}
    >
      <div className="heroBanner__content">
        <h1 className="heroBanner__title">
          {movie.title}
        </h1>

        <div className="heroBanner__buttons">
          <button
            className="heroBanner__button"
            onClick={() => navigate(`/watch/${movie.id}`)}
          >
            ▶ Play
          </button>

          <button className="heroBanner__button heroBanner__button--secondary">
            + My List
          </button>
        </div>

        <p className="heroBanner__description">
          {movie.description}
        </p>
      </div>

      <div className="heroBanner__fadeBottom" />
    </header>
  );
};

export default HeroBanner;