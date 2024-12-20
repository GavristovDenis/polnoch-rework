import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import walkStone from "../../../../assets/walkStone.mp3";
export const DlcEnd = () => {
  const [dialogueStage, setDialogueStage] = useState(1);
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const walkStoneRef = useRef(new Audio(walkStone));

  const navigate = useNavigate();

  useEffect(() => {
    walkStoneRef.current.play();
    setOpacity(1);
    const handleEnded = () => {
      walkStoneRef.current.currentTime = 0; // Сбрасываем время воспроизведения
      walkStoneRef.current.play(); // Запускаем воспроизведение заново
    };

    walkStoneRef.current.addEventListener("ended", handleEnded);

    return () => {
      walkStoneRef.current.removeEventListener("ended", handleEnded);
    };
  }, []);
  const handleExit = () => {
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/dlc_video");
    }, 3000);
  };
  return (
    <div
      className="dlc_end_container"
      style={{
        transition: "opacity 2s ease, background-color 1s ease",
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
      }}
    >
      <div className="message_container">
        {dialogueStage === 1 ? (
          <div
            className="message_box"
            onClick={() => setDialogueStage((prev) => prev + 1)}
          >
            ты входишь в тёмный корридор. вокруг ничего не видно, ты даже не
            можешь нащупать стены. ты стараешься аккуратным шагом двигаться
            вперёд.
          </div>
        ) : dialogueStage === 2 ? (
          <div className="message_box" onClick={handleExit}>
            внезапно, пол под тобой резко исчезает, будто его никогда и не было.
          </div>
        ) : null}
      </div>
    </div>
  );
};
