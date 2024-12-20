import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Eleven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          прости, но ты можешь сказать, кто он? возможно, это поможет нам
          выбраться.
        </div>
      </div>
    </>
  );
};
