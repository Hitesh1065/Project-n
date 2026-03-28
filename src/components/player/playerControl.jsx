// src/components/player/PlayerControls.jsx
import { assets } from "../../assets";

const PlayerControls = ({ videoRef, onBack }) => {
  const togglePlay = () => {
    if (!videoRef.current) return;
    videoRef.current.paused
      ? videoRef.current.play()
      : videoRef.current.pause();
  };

  const toggleFullscreen = () => {
    const el = videoRef.current;
    if (!document.fullscreenElement) el.requestFullscreen();
    else document.exitFullscreen();
  };

  return (
    <div className="controls">
      <button className="controls__back" onClick={onBack}>
        ← Back
      </button>

      <div className="controls__center">
        <button onClick={togglePlay}>
          <img src={assets.icons.play} alt="" />
        </button>
      </div>

      <div className="controls__right">
        <button onClick={toggleFullscreen}>⛶</button>
      </div>
    </div>
  );
};

export default PlayerControls;