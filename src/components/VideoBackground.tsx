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
        <div className="title">
          <span>ты решил сбежать</span>
        </div>
        <div className="sub_title">
          последнее, что ты помнишь - как тебя ослепило яркой вспышкой.
          <br /> жизнь продолжается, но туманные воспоминания о загадочном месте
          не дают тебе покоя
        </div>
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

export default VideoBackground;
