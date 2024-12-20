import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Four: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container">
        <div
          className="message_back_button"
          onClick={() => setDialogueStage((prev) => prev - 1)}
        >
          {"<"}
        </div>
        <div className="message_speaker">...</div>
        <div
          className="message_box"
          onClick={() => setDialogueStage((prev) => prev + 1)}
        >
          прошу, я знаю только...
        </div>
      </div>
    </>
  );
};
