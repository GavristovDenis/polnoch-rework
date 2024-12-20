import { FC, useEffect } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";

export const SixSixSix: FC<MessageBoxPropsPause> = ({
  setDialogueStage,
  handlePause,
}) => {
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
          ты хочешь спастить. но ты не хочешь спасать. нужный думает лишь о
          себе. нужный причиняет боль. ты же боишься.
        </div>
      </div>
    </>
  );
};
