import { useEffect, useState } from "react";
import { getMovies } from "../utils/api";
import MovieRow from "../components/home/MovieRow";
import HeroBanner from "../components/home/Herobanner";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [groupedMovies, setGroupedMovies] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        const safeMovies = Array.isArray(data) ? data : [];
        setMovies(safeMovies);

        const grouped = safeMovies.reduce((acc, movie) => {
          if (!acc[movie.genre]) {
            acc[movie.genre] = [];
          }
          acc[movie.genre].push(movie);
          return acc;
        }, {});

        setGroupedMovies(grouped);
      } catch (err) {
        setError(err.message || "Failed to load movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (!movies.length) {
    return <div style={{ color: "white", padding: "20px" }}>Loading...</div>;
  }

  if (loading) {
    return <div style={{ padding: "100px 24px", color: "#fff" }}>Loading movies...</div>;
  }

  if (error) {
    return <div style={{ padding: "100px 24px", color: "#fff" }}>{error}</div>;
  }

  if (!movies.length) {
    return <div style={{ padding: "100px 24px", color: "#fff" }}>No movies available yet.</div>;
  }

  return (
    <div>
      {movies.length > 0 && <HeroBanner movie={movies[0]} />}

      {Object.keys(groupedMovies).map((genre) => (
        <MovieRow
          key={genre}
          title={genre}
          movies={groupedMovies[genre]}
        />
      ))}
    </div>
  );
};

export default Home;