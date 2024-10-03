import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import lightAudio from "../../../assets/light.mp3";
import backgroundImage from "../../../assets/Blood4.jpg";
import gameOverSound from "../../../assets/gameover.mp3";

export const BadLabyrynth3 = () => {
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [lightOn, setLightOn] = useState(false);
  const lightAudioRef = useRef(new Audio(lightAudio));
  const gameOverAudioRef = useRef(new Audio(gameOverSound));
  const navigate = useNavigate();

  const handleLightSwitch = () => {
    lightAudioRef.current.play();
    gameOverAudioRef.current.play();
    setLightOn(true);
  };

  const handleTryAgain = () => {
    gameOverAudioRef.current.pause();
    setFadeToBlack(true); // Устанавливаем состояние для начала анимации
    setTimeout(() => {
      navigate("/labyrynth");
    }, 3000); // Переход через 3 секунды
  };

  return (
    <div
      className="light_main_container"
      style={{
        transition: "opacity 1s ease, background-color 1s ease",
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: lightOn ? `url(${backgroundImage})` : "black",
        backgroundSize: "cover",
        backgroundPosition: "top center",
        opacity: fadeToBlack ? 0 : 1, // Плавный уход в черный
      }}
    >
      {!lightOn ? (
        <div className="gameover_press_me" onClick={handleLightSwitch}>
          нажми на меня
        </div>
      ) : (
        <div className="gameover_text_container">
          <div className="gameover_text">
            я не помню, сколько уже здесь брожу... <br /> видимо, мне никогда
            уже отсюда не выбраться
          </div>
          <br />
          <div className="try_again_text" onClick={handleTryAgain}>
            попробовать снова?
          </div>
        </div>
      )}
    </div>
  );
};
