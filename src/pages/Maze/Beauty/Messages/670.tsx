import { FC, useEffect, useRef } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v3.mp3";
export const SixSevenZero: FC<MessageBoxPropsPause> = ({
  setDialogueStage,
  handlePause,
}) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
  useEffect(() => {
    handlePause();
  }, []);
  return (
    <>
      <div className="message_container" onClick={() => setDialogueStage(1000)}>
        <div className="message_speaker">Красота</div>
        <div className="message_box">ты жалкий лжец</div>
      </div>
    </>
  );
};
