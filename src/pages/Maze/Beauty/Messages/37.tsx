import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const ThirtySeven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">что?...</div>
      </div>
    </>
  );
};
