import { useNavigate } from "react-router-dom";
import dlcVideo from "../../../assets/dlcVideo.mp4";
import GifBackground from "../../../assets/dlcEnd.gif";
import ReactAudioPlayer from "react-audio-player";
import MainTheme from "../../../assets/чсв.mp3";
export const EndVideo = () => {
  const navigate = useNavigate();
  const handleVideoEnd = () => {
    navigate("/");
  };

  return (
    <>
      {window.screen.width > 1100 ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <video
            autoPlay
            onEnded={handleVideoEnd}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "100%",
              height: "100%",
              objectFit: "cover", // обрезает видео, чтобы оно заполнило весь экран
              transform: "translate(-50%, -50%)", // центрирует видео
            }}
          >
            <source src={dlcVideo} type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>
      ) : (
        <div className="gif-container">
          <img src={GifBackground} alt="Gif Background" className="main_gif" />
          <ReactAudioPlayer
            autoPlay={true}
            src={MainTheme}
            controls
            controlsList="nodownload"
            style={{ display: "none" }}
            onEnded={handleVideoEnd}
          />
        </div>
      )}
    </>
  );
};
