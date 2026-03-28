// src/components/home/HoverPreview.jsx

import { assets } from "../../assets";

const HoverPreview = ({ videoSrc }) => {
  return (
    <div className="preview">
      <video
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="preview__controls">
        <button className="preview__play">
          <img src={assets.icons.play} alt="" />
        </button>
        <button className="preview__add">
          <img src={assets.icons.add} alt="" />
        </button>
      </div>
    </div>
  );
};

export default HoverPreview;