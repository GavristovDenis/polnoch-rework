import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import stairAudio from "../../../assets/stairsSound.mp3";
import { useStore } from "../../../store/store";
import Walls from "../../../assets/BeautyPath2.jpg";
import Card from "../../../assets/Krasotabefore.jpg";
import cardOpen from "../../../assets/pickUpSound.mp3";
export const ExtraLabyrynth1 = () => {
  const { setDidEnter } = useStore();
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [showText, setShowText] = useState(1);
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(stairAudio));
  const pickUpAudioRef = useRef(new Audio(cardOpen));
  const handleGoRight = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/12");
    }, 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    setTimeout(() => {
      setShowText(2);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (showText === 2) {
      pickUpAudioRef.current.play();
    }
    if (showText === 3) {
      setTimeout(() => {
        setShowText(0);
      }, 4000);
    }
  }, [showText]);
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
      {showText === 1 ? (
        <div className="gameover_text">
          ты находишь шелковый мешок. он явно не отсюда. <br /> внутри аккуратно
          свёрнутое полотно. ты разворачиваешь его и видишь портрет
          <br />
          какой-то девушки
        </div>
      ) : showText === 2 ? (
        <div className="labyrynth_modal">
          <img src={Card} className="labyrynth_card" />
          <br />
          <br />
          <br />
          <div
            className="maze_modal_close_button"
            onClick={() => setShowText(3)}
          >
            закрыть
          </div>
        </div>
      ) : showText === 3 ? (
        <div className="gameover_text">
          ей можно любоваться вечно, но надо идти дальше
        </div>
      ) : (
        <div className="labyrynth_buttons">
          <div className="labyrynth_right_button" onClick={handleGoRight}>
            направо
          </div>
        </div>
      )}
    </div>
  );
};
