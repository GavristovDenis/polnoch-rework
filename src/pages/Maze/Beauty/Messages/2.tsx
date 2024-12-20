import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Two: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          прошу прощения, я не хотел беспокоить вас. просто заблудился.
          пожалуйста, дайте мне уйти.
        </div>
      </div>
    </>
  );
};
