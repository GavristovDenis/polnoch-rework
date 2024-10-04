import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import lightAudio from "../../../assets/light.mp3";
import backgroundImage from "../../../assets/Drc.jpg";
import stairsAudio from "../../../assets/stairsSound.mp3";
export const Light = () => {
  const [opacity, setOpacity] = useState(1);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [showFirstMessage, setShowFirstMessage] = useState(false);
  const [showSecondMessage, setShowSecondMessage] = useState(false);
  const [lightOn, setLightOn] = useState(false);
  const lightAudioRef = useRef(new Audio(lightAudio));
  const stairsAudioRef = useRef(new Audio(stairsAudio));
  const navigate = useNavigate();

  const handleLightSwitch = () => {
    lightAudioRef.current.play();
    setLightOn(true);
    setTimeout(() => {
      stairsAudioRef.current.play();
      setFadeToBlack(true);
      setOpacity(0); // Начинаем плавное исчезновение
    }, 2000);
  };

  useEffect(() => {
    if (fadeToBlack) {
      const timer = setTimeout(() => {
        navigate("/labyrynth");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [fadeToBlack, navigate]);

  useEffect(() => {
    setTimeout(() => {
      setShowFirstMessage(true);
    }, 2000);
    setTimeout(() => {
      setShowFirstMessage(false);
    }, 4000);
    setTimeout(() => {
      setShowSecondMessage(true);
    }, 5000);
  }, []);

  return (
    <div
      className="light_main_container"
      style={{
        transition: "opacity 3s ease, background-color 3s ease",
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: lightOn ? `url(${backgroundImage})` : "",
        backgroundSize: "cover",
        backgroundPosition: "top center",
        opacity: fadeToBlack ? opacity : 1, // Применяем состояние непрозрачности
      }}
    >
      {lightOn ? null : (
        <div className="light_switch" onClick={handleLightSwitch} />
      )}
      {showFirstMessage && !lightOn ? (
        <div className="light_text">
          дверь захлопнулась и <br />
          не поддаётся
        </div>
      ) : showSecondMessage && !lightOn ? (
        <div className="light_text">
          ничего не видно. нужно как-то включить свет. <br /> где-то здесь
          наверняка есть выключатель
        </div>
      ) : null}
    </div>
  );
};
