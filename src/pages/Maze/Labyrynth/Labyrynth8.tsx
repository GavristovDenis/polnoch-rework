import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import stairAudio from "../../../assets/stairsSound.mp3";
import { useStore } from "../../../store/store";
import Walls from "../../../assets/BeautyPath1.jpg";
export const Labyrynth8 = () => {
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
      navigate("/21");
    }, 3000);
  };

  const handleGoRight = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/9");
    }, 3000);
  };
  const handleGoForward = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/11");
    }, 3000);
  };
  const handleGoBack = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/21");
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
          ты видишь странные следы. интересно, куда они ведут
        </div>
      ) : (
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
      )}
    </div>
  );
};
