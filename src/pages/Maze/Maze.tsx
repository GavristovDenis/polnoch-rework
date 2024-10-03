import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import climbAudio from "../../assets/e2b978ec97e8614.mp3";
import podvalAudio from "../../assets/podvalSound.wav";
import { useStore } from "../../store/store";

export const Maze = () => {
  const { didEnter, setDidEnter } = useStore();
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(climbAudio));
  const audioRefPodval = useRef(new Audio(podvalAudio));
  const [isEntering, setIsEntering] = useState(false);

  const handleMouseEnter = () => {
    audioRef.current.play();
  };

  const handleMouseLeave = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  const handleMouseEnter2 = () => {
    audioRefPodval.current.play();
  };

  const handleMouseLeave2 = () => {
    audioRefPodval.current.pause();
    audioRefPodval.current.currentTime = 0;
  };

  const handleEnterClick = () => {
    setIsEntering(true);
    setTimeout(() => {
      setDidEnter(true);
      setIsEntering(false);
    }, 1000);
  };

  const navigateReader = () => {
    setIsEntering(true);
    setTimeout(() => {
      audioRefPodval.current.pause();
      audioRefPodval.current.currentTime = 0;
      navigate("/reader");
    }, 1000);
  };

  const navigateLadder = () => {
    setIsEntering(true);
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setTimeout(() => {
      navigate("/bad_ending");
    }, 1000);
  };

  useEffect(() => {
    setDidEnter(false);
  }, [setDidEnter]);

  if (!didEnter) {
    return (
      <div
        className={`not_available_container ${isEntering ? "fade-out" : ""}`}
      >
        <div className="hero-container">
          <h2 className="hero glitch layers" data-text="Войти">
            <span className="maze_text" onClick={handleEnterClick}>
              Войти
            </span>
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className={`maze_container ${isEntering ? "fade-out" : ""}`}>
      <div
        className="maze_text"
        style={{
          position: "absolute",
          left: "10%",
          bottom: "40%",
          color: "white",
          fontSize: "30px",
        }}
        onMouseEnter={handleMouseEnter2}
        onMouseLeave={handleMouseLeave2}
        onClick={navigateReader}
      >
        подвал
      </div>
      <div
        className="maze_text"
        style={{
          position: "absolute",
          left: "60%",
          bottom: "60%",
          color: "white",
          fontSize: "30px",
        }}
        onClick={navigateLadder}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        лестница
      </div>
    </div>
  );
};
