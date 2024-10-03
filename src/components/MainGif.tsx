import { useNavigate } from "react-router-dom";
import GifBackground from "../assets/main.gif";

const GifWithTextOverlay = () => {
  const navigate = useNavigate();
  return (
    <div className="gif-container">
      <img src={GifBackground} alt="Gif Background" className="main_gif" />
      <div className="text-overlay">
        <a
          href="https://band.link/plnch"
          target="blank"
          className="title"
          onClick={() => navigate("/")}
        >
          <span className="maze_main_button_text">ты решил сбежать</span>
        </a>
        <br />
        <br />
        <div className="sub_title">
          последнее, что ты помнишь - как тебя ослепило яркой вспышкой.
          <br /> жизнь продолжается, но туманные воспоминания о загадочном месте
          не дают тебе покоя
        </div>
      </div>
    </div>
  );
};

export default GifWithTextOverlay;
