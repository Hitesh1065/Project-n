// src/assets/index.js

// Logos
import netflixLogoRed from "./images/logo/netflix-red.svg";
import netflixLogoWhite from "./images/logo/netflix-white.png";

// Posters
import poster1 from "./images/posters/movie_1.jpg";
import poster2 from "./images/posters/movie_2.jpg";
import poster3 from "./images/posters/movie_3.jpg";

// Backdrops (Hero banners)
import hero1 from "./images/backdrops/hero_1.jpg";
import hero2 from "./images/backdrops/hero_2.jpg";

// Profile
import defaultAvatar from "./images/profiles/default-avatar.png";

// UI Icons
import playIcon from "./images/ui/play-icon.svg";
import infoIcon from "./images/ui/info-icon.svg";
import addIcon from "./images/ui/add-icon.svg";

// Preview Videos
import preview1 from "./videos/previews/preview_1.mp4";

export const assets = {
  logos: {
    red: netflixLogoRed,
    white: netflixLogoWhite,
  },
  posters: [poster1, poster2, poster3],
  heroes: [hero1, hero2],
  profile: {
    default: defaultAvatar,
  },
  icons: {
    play: playIcon,
    info: infoIcon,
    add: addIcon,
  },
  previews: {
    preview1,
  },
};