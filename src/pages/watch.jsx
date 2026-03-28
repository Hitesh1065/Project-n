import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProfile, buildAssetUrl } from "../utils/api";

const BASE_URL = "http://127.0.0.1:8000";

const Watch = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${BASE_URL}/movies/${id}`,
          {
            headers: {
              "Authorization": `Bearer ${token}`
            }
          }
        );

        const data = await response.json();
        setMovie(data);
      } catch (err) {
        console.error("Failed to fetch movie", err);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <div style={{ color: "white" }}>Loading...</div>;

  return (
    <div style={{ backgroundColor: "black", color: "white", minHeight: "100vh" }}>
      <h1 style={{ padding: "20px" }}>{movie.title}</h1>

      <video
        width="100%"
        controls
        autoPlay
        src={buildAssetUrl(movie.video_url)}
      />

      <p style={{ padding: "20px" }}>{movie.description}</p>
    </div>
  );
};

export default Watch;