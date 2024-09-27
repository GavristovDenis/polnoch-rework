import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import bookAudio from "../../../assets/bookOpen.wav";
import pdfFile from "./polnoch.pdf";
export const Reader = () => {
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(bookAudio));
  const handleClick = () => {
    audioRef.current.play();
    navigate("/");
  };
  return (
    <div className="not_available_container">
      <div className="hero-container">
        <h2 className="hero glitch layers" data-text="Файл">
          <a
            className="maze_text"
            style={{ textDecoration: "none", color: "white" }}
            href={pdfFile}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
          >
            Ты нашёл какую-то книгу. Открыть?
          </a>
        </h2>
      </div>
    </div>
  );
};
