import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Seventeen: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div
        className="message_back_button"
        onClick={() => setDialogueStage((prev) => prev - 1)}
      >
        {"<"}
      </div>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          самый действенный инструмент для исправления несовершенств - это...
        </div>
      </div>
    </>
  );
};
