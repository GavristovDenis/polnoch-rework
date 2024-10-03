import VideoBackground from "../../../components/VideoBackground";

import GifWithTextOverlay from "../../../components/MainGif";
import { useEffect, useState } from "react";

export const RunAwayPage = () => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div
      className="run_away_page"
      style={{
        opacity: opacity,
        backgroundColor: "black",
      }}
    >
      {window.screen.width > 1100 ? (
        <VideoBackground />
      ) : (
        <GifWithTextOverlay />
      )}
    </div>
  );
};
