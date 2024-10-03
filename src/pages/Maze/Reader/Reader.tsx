import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import bookAudio from "../../../assets/bookOpen.wav";
import runAwaySound from "../../../assets/runAwaySound.mp3";
import walkingSound from "../../../assets/walkingSound.mp3";
import pdfFile from "./polnoch.pdf";
export const Reader = () => {
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(bookAudio));
  const audioRefRun = useRef(new Audio(runAwaySound));
  const audioRefWalk = useRef(new Audio(walkingSound));
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const handleClick = () => {
    audioRef.current.play();
  };
  const handleRunAway = () => {
    audioRefRun.current.play();
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/");
    }, 3000);
  };
  const handleContinue = () => {
    audioRefWalk.current.play();
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/cypher");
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
      className="reader_main_container"
      style={{
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
      }}
    >
      <div className="reader_text">Ты нашёл дневник</div>
      <div className="reader_buttons_container">
        <a
          style={{ textDecoration: "none", color: "white" }}
          href={pdfFile}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="maze_main_button_text"
        >
          Открыть
        </a>
        <div
          style={{ cursor: "pointer" }}
          className="maze_main_button_text"
          onClick={handleContinue}
        >
          Пойти дальше
        </div>

        <div
          style={{ cursor: "pointer" }}
          className="maze_main_button_text"
          onClick={handleRunAway}
        >
          Сбежать
        </div>
      </div>
    </div>
  );
};
