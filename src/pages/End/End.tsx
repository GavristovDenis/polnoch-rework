import { useState, useEffect } from "react";
import ReactAudioPlayer from "react-audio-player";

import edV from "../../assets/edV.mp3";
export const End = () => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="end_main_container"
      style={{
        opacity: opacity,
        backgroundColor: "black",
      }}
    >
      <div className="end_main_buttons_container">
        <ReactAudioPlayer
          src={edV}
          autoPlay
          controls
          controlsList="nodownload"
        />
      </div>
    </div>
  );
};
