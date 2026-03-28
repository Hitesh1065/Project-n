// src/utils/dummyData.js
import { assets } from "../assets";

export const featuredMovie = {
  id: 1,
  title: "Stranger Things",
  description: "When a young boy vanishes, a small town uncovers a mystery.",
  backdrop: assets.heroes[0],
};

export const movieRows = [
  {
    id: "trending",
    title: "Trending Now",
    movies: assets.posters.map((poster, index) => ({
      id: index + 1,
      poster,
      preview: assets.previews.preview1,
      watchSrc: assets.previews.preview1, // V1: reuse preview as watch source
    })),
  },
];