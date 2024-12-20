import { FC, useEffect, useRef } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v3.mp3";
export const SixSixSix: FC<MessageBoxPropsPause> = ({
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
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          ты хочешь спастись. но ты не хочешь спасать. нужный думает лишь о
          себе. нужный причиняет боль. ты же боишься.
        </div>
      </div>
    </>
  );
};
