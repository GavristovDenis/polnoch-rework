import { FC, useEffect } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";
export const SixSixNine: FC<MessageBoxPropsPause> = ({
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
        <div className="message_box">я ненавижу свою мать.</div>
      </div>
    </>
  );
};
