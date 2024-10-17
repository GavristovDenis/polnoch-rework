import { useNavigate } from "react-router-dom";
import GifBackground from "../assets/main.gif";

const GifWithTextOverlay = () => {
  const navigate = useNavigate();
  return (
    <div className="gif-container">
      <img src={GifBackground} alt="Gif Background" className="main_gif" />
      <div className="text-overlay">
        <div className="title">
          <span className="maze_main_button_text">ты решил сбежать</span>
        </div>
        <br />

        <div className="sub_title">
          последнее, что ты помнишь - как тебя ослепило яркой вспышкой.
          <br /> жизнь продолжается, но туманные воспоминания о загадочном месте
          не дают тебе покоя
        </div>
        <br />
        <a
          target="blank"
          href="https://band.link/plnch"
          className="maze_run_button_text"
          onClick={() => navigate("/")}
          style={{ marginTop: "10%" }}
        >
          слушать альбом
        </a>
      </div>
    </div>
  );
};

export default GifWithTextOverlay;
