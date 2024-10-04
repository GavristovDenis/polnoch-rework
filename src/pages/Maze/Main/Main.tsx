import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import enterAudio from "../../../assets/ancient_game_dungeon_unlock_1.mp3";
import runAwayAudio from "../../../assets/runAwaySound.mp3";
import { useStore } from "../../../store/store";

export const Main = () => {
  const { setDidEnter } = useStore();
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef(new Audio(enterAudio));
  const audioRefRun = useRef(new Audio(runAwayAudio));

  const handleEnter = () => {
    audioRef.current.play();
    setFadeToBlack(true);
    setDidEnter(true);
    setTimeout(() => {
      navigate("/reader");
    }, 3000);
  };

  const handleRun = () => {
    audioRefRun.current.play();
    setDidEnter(true);
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/run_away");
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
      className="maze_main_container"
      style={{
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
      }}
    >
      <div className="maze_main_buttons_container">
        <div className="maze_main_button_text" onClick={handleEnter}>
          войти
        </div>
        <div className="maze_main_button_text" onClick={handleRun}>
          сбежать
        </div>
      </div>
    </div>
  );
};
