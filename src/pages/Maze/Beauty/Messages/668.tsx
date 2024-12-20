import { FC, useEffect } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";
export const SixSixEight: FC<MessageBoxPropsPause> = ({
  setDialogueStage,
  handlePause,
}) => {
  useEffect(() => {
    handlePause();
  }, []);
  return (
    <>
      <div className="message_container" onClick={() => setDialogueStage(1000)}>
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          какое разочарование. ты боишься. я помогу тебе избавиться от страха.
        </div>
      </div>
    </>
  );
};
