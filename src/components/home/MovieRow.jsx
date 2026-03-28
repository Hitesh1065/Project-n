import MovieCard from "./moviecard";
import "./movierow.css";

const MovieRow = ({ title, movies }) => {
  return (
    <div className="movieRow">
      <h2 className="movieRow__title">{title}</h2>

      <div className="movieRow__posters">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;