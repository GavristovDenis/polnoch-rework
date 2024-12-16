import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { One } from "./Messages/1";
import BeautyCalm from "../../../assets/BeautyCalm.jpg";
import BeautyThink from "../../../assets/BeautyThink.jpg";
import { Two } from "./Messages/2";
import { Three } from "./Messages/3";
import { Four } from "./Messages/4";
import { Five } from "./Messages/5";
import { Six } from "./Selectors/6";
export const Beauty = () => {
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [dialogueStage, setDialogueStage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    setTimeout(() => {
      setDialogueStage(1);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  console.log(dialogueStage);
  return (
    <div
      style={{
        transition: "opacity 1s ease, background-color 1s ease",
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "flex-end",
        backgroundImage:
          dialogueStage === 1 || dialogueStage === 2 || dialogueStage === 5
            ? `url(${BeautyCalm})`
            : dialogueStage === 3 || dialogueStage === 4
            ? `url(${BeautyThink})`
            : `url(${BeautyCalm})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
      }}
    >
      {dialogueStage === 1 ? (
        <One setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 2 ? (
        <Two setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 3 ? (
        <Three setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 4 ? (
        <Four setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 5 ? (
        <Five setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 6 ? (
        <Six setDialogueStage={setDialogueStage} />
      ) : null}
    </div>
  );
};
