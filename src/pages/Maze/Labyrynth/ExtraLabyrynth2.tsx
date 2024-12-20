import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import stairAudio from "../../../assets/stairsSound.mp3";
import { useStore } from "../../../store/store";
import Walls from "../../../assets/BeautyPath3.jpg";
export const ExtraLabyrynth2 = () => {
  const { setDidEnter } = useStore();
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [showText, setShowText] = useState(true);
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(stairAudio));

  const handleGoLeft = () => {
    audioRef.current.play();
    setFadeToBlack(true);
    setDidEnter(true);
    setTimeout(() => {
      navigate("/beauty");
    }, 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    setTimeout(() => {
      setShowText(false);
    }, 3000);
  });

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
      {showText ? (
        <div className="gameover_text">
          странно, раньше здесь
          <br /> не было этой двери
        </div>
      ) : (
        <div className="labyrynth_buttons">
          <div className="labyrynth_left_button" onClick={handleGoLeft}>
            налево
          </div>
        </div>
      )}
    </div>
  );
};
