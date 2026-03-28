// src/components/player/VideoPlayer.jsx
import { useEffect, useRef, useState } from "react";
import PlayerControls from "./playerControl";
import "./player.css";

const VideoPlayer = ({ src, onBack }) => {
  const videoRef = useRef(null);
  const hideTimer = useRef(null);
  const [showControls, setShowControls] = useState(true);

  const resetHideTimer = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 2500);
  };

  useEffect(() => {
    resetHideTimer();
    const handleKey = (e) => {
      if (!videoRef.current) return;
      if (e.code === "Space") {
        e.preventDefault();
        videoRef.current.paused
          ? videoRef.current.play()
          : videoRef.current.pause();
      }
      if (e.code === "ArrowRight") videoRef.current.currentTime += 5;
      if (e.code === "ArrowLeft") videoRef.current.currentTime -= 5;
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <div className="player" onMouseMove={resetHideTimer}>
      <video
        ref={videoRef}
        src={src}
        className="player__video"
        autoPlay
        controls={false}
      />

      {showControls && (
        <PlayerControls videoRef={videoRef} onBack={onBack} />
      )}
    </div>
  );
};

export default VideoPlayer;