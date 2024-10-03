import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import enterAudio from "../../../assets/stairsSound.mp3";
import Walls from "../../../assets/Blood2.jpg";
import { useStore } from "../../../store/store";

export const BadLabyrynth2 = () => {
  const { setDidEnter } = useStore();
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(enterAudio));

  const handleGoLeft = () => {
    audioRef.current.play();
    setFadeToBlack(true);
    setDidEnter(true);
    setTimeout(() => {
      navigate("/23");
    }, 3000);
  };

  const handleGoRight = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/23");
    }, 3000);
  };
  const handleGoForward = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/23");
    }, 3000);
  };
  const handleGoBack = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/23");
    }, 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        transition: "opacity 1s ease, background-color 1s ease",
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${Walls})`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
      }}
    >
      <div className="labyrynth_buttons">
        <div className="labyrynth_back_button" onClick={handleGoBack}>
          назад
        </div>
        <div className="labyrynth_forward_button" onClick={handleGoForward}>
          вперёд
        </div>
        <div className="labyrynth_left_button" onClick={handleGoLeft}>
          налево
        </div>
        <div className="labyrynth_right_button" onClick={handleGoRight}>
          направо
        </div>
      </div>
    </div>
  );
};
