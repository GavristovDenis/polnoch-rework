import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { One } from "./Messages/1";
import BeautyCalm from "../../../assets/BeautyCalm.jpg";
import BeautyThink from "../../../assets/BeautyThink.jpg";
import BeautyAngry from "../../../assets/BeautyAngry.jpg";
import BeautyDeath from "../../../assets/BeautyDeath.jpg";
import BeautyDeathClose from "../../../assets/BeautyDeathClose.jpg";
import BeautySurprise from "../../../assets/BeautySurprise.jpg";
import { Two } from "./Messages/2";
import { Three } from "./Messages/3";
import { Four } from "./Messages/4";
import { Five } from "./Messages/5";
import { Six } from "./Selectors/6";
import { Seven } from "./Messages/7";
import { SixSixSeven } from "./Messages/667";
import { SixSixSix } from "./Messages/666";
import { Thousand } from "./Messages/1000";
import { ThousandOne } from "./Messages/1001";
import { Eight } from "./Messages/8";
import { Nine } from "./Messages/9";
import { Ten } from "./Messages/10";
import { Eleven } from "./Messages/11";
import { Twelve } from "./Messages/12";
import { Thirteen } from "./Messages/13";
import { Fourteen } from "./Messages/14";
import { Fifteen } from "./Selectors/15";
import { Sixteen } from "./Messages/16";
import { SixSixEight } from "./Messages/668";
import { Seventeen } from "./Messages/17";
import { Eighteen } from "./Selectors/18";
import { Nineteen } from "./Messages/19";
import { Twenty } from "./Messages/20";
import { TwentyOne } from "./Selectors/21";
import { TwentyTwo } from "./Messages/22";
import { TwentyThree } from "./Messages/23";
import { TwentyFour } from "./Messages/24";
import { TwentyFive } from "./Messages/25";
import { TwentySix } from "./Messages/26";
import { TwentySeven } from "./Messages/27";
import { TwentyEight } from "./Messages/28";
import { TwentyNine } from "./Messages/29";
import { Thirty } from "./Messages/30";
import { ThirtyOne } from "./Messages/31";
import { SixSixNine } from "./Messages/669";
import { ThirtyTwo } from "./Messages/32";
import { ThirtyThree } from "./Messages/33";
import { ThirtyFour } from "./Messages/34";
import { ThirtyFive } from "./Messages/35";
import { ThirtySix } from "./Selectors/36";
import { ThirtySeven } from "./Messages/37";
export const Beauty = () => {
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [dialogueStage, setDialogueStage] = useState(0);
  const navigate = useNavigate();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const images = [
    BeautyCalm,
    BeautyThink,
    BeautyAngry,
    BeautyDeath,
    BeautyDeathClose,
    BeautySurprise,
  ];
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [images]);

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
          dialogueStage === 1 ||
          dialogueStage === 2 ||
          dialogueStage === 5 ||
          dialogueStage === 6 ||
          dialogueStage === 12 ||
          dialogueStage === 13 ||
          dialogueStage === 14 ||
          dialogueStage === 15 ||
          dialogueStage === 22 ||
          dialogueStage === 23 ||
          dialogueStage === 24 ||
          dialogueStage === 25
            ? `url(${BeautyCalm})`
            : dialogueStage === 3 ||
              dialogueStage === 4 ||
              dialogueStage === 7 ||
              dialogueStage === 8 ||
              dialogueStage === 16 ||
              dialogueStage === 19 ||
              dialogueStage === 20 ||
              dialogueStage === 34
            ? `url(${BeautyThink})`
            : dialogueStage === 666 ||
              dialogueStage === 667 ||
              dialogueStage === 668 ||
              dialogueStage === 669 ||
              dialogueStage === 35
            ? `url(${BeautyAngry})`
            : dialogueStage === 9 ||
              dialogueStage === 10 ||
              dialogueStage === 11 ||
              dialogueStage === 26 ||
              dialogueStage === 27 ||
              dialogueStage === 28 ||
              dialogueStage === 29 ||
              dialogueStage === 30 ||
              dialogueStage === 31 ||
              dialogueStage === 32 ||
              dialogueStage === 33
            ? `url(${BeautySurprise})`
            : dialogueStage === 1000
            ? `url(${BeautyDeath})`
            : dialogueStage === 1001
            ? `url(${BeautyDeathClose})`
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
      ) : dialogueStage === 7 ? (
        <Seven setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 8 ? (
        <Eight setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 9 ? (
        <Nine setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 10 ? (
        <Ten setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 11 ? (
        <Eleven setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 12 ? (
        <Twelve setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 13 ? (
        <Thirteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 14 ? (
        <Fourteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 15 ? (
        <Fifteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 16 ? (
        <Sixteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 17 ? (
        <Seventeen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 18 ? (
        <Eighteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 19 ? (
        <Nineteen setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 20 ? (
        <Twenty setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 21 ? (
        <TwentyOne setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 22 ? (
        <TwentyTwo setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 23 ? (
        <TwentyThree setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 24 ? (
        <TwentyFour setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 25 ? (
        <TwentyFive setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 26 ? (
        <TwentySix setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 27 ? (
        <TwentySeven setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 28 ? (
        <TwentyEight setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 29 ? (
        <TwentyNine setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 30 ? (
        <Thirty setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 31 ? (
        <ThirtyOne setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 32 ? (
        <ThirtyTwo setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 33 ? (
        <ThirtyThree setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 34 ? (
        <ThirtyFour setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 35 ? (
        <ThirtyFive setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 36 ? (
        <ThirtySix setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 37 ? (
        <ThirtySeven setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 668 ? (
        <SixSixEight setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 666 ? (
        <SixSixSix setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 667 ? (
        <SixSixSeven setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 669 ? (
        <SixSixNine setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 1000 ? (
        <Thousand setDialogueStage={setDialogueStage} />
      ) : dialogueStage === 1001 ? (
        <ThousandOne setFadeToBlack={setFadeToBlack} />
      ) : null}
    </div>
  );
};
