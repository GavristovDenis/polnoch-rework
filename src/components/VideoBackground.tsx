import { useNavigate } from "react-router-dom";
import mainPageVideo from "../assets/mainPageVideo.mp4";
const VideoBackground = () => {
  const navigate = useNavigate();
  return (
    <div className="video-background">
      <video autoPlay loop muted controls={false}>
        <source src={mainPageVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="content">
        <a
          href="https://band.link/plnch"
          target="blank"
          className="title"
          onClick={() => navigate("/")}
        >
          <span className="maze_main_button_text">ты решил сбежать</span>
        </a>
        <div className="sub_title">
          последнее, что ты помнишь - как тебя ослепило яркой вспышкой.
          <br /> жизнь продолжается, но туманные воспоминания о загадочном месте
          не дают тебе покоя
        </div>
      </div>
    </div>
  );
};

export default VideoBackground;
