import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import stairAudio from "../../../assets/stairsSound.mp3";
import pickUpSound from "../../../assets/pickUpSound.mp3";
import { useStore } from "../../../store/store";
import Walls from "../../../assets/Walls.jpg";
import Card from "../../../assets/Brosist jp .jpg";
export const Labyrynth4 = () => {
  const { setDidEnter } = useStore();
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(stairAudio));
  const audioRefPickUp = useRef(new Audio(pickUpSound));
  const [showModal, setShowModal] = useState(true);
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
      navigate("/21");
    }, 3000);
  };
  const handleGoForward = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/21");
    }, 3000);
  };
  const handleGoBack = () => {
    audioRef.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/5");
    }, 3000);
  };
  const handleCloseModal = () => {
    setTimeout(() => {
      setShowModal(false);
    }, 500);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    audioRefPickUp.current.play();
    setShowModal(true);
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
        position: "relative",
      }}
    >
      {showModal ? (
        <div className="labyrynth_modal">
          <img src={Card} className="labyrynth_card" />
          <br />
          <div style={{ textAlign: "center", fontSize: "25px" }}>
            карточка? <br />
            кажется, ты на правильном пути
          </div>
          <br />
          <br />
          <div className="maze_modal_close_button" onClick={handleCloseModal}>
            закрыть
          </div>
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
