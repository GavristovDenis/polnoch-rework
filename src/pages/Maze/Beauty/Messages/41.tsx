import { FC, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MessageBoxPropsFadeToBlack } from "../../../../types/MessageBox";
import WalkSound from "../../../../assets/stairsSound.mp3";
export const FortyOne: FC<MessageBoxPropsFadeToBlack> = ({
  setFadeToBlack,
}) => {
  const navigate = useNavigate();
  const walkAudioRef = useRef(new Audio(WalkSound));
  const toggleExit = () => {
    setFadeToBlack(true);
    walkAudioRef.current.play();

    setTimeout(() => {
      navigate("/dlc_end");
    }, 4000);
  };
  return (
    <>
      <div className="message_get_away" onClick={toggleExit}>
        выйти
      </div>
    </>
  );
};
