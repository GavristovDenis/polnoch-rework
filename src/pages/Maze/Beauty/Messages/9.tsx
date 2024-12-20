import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Nine: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container">
        <div
          className="message_back_button"
          onClick={() => setDialogueStage((prev) => prev - 1)}
        >
          {"<"}
        </div>
        <div className="message_speaker">Красота</div>
        <div
          className="message_box"
          onClick={() => setDialogueStage((prev) => prev + 1)}
        >
          он прошлое, он непрощёный, он непреодолимый. если ты его позвал, он
          уже никогда тебя не покинет. он моё начало. он был с ней заодно.
        </div>
      </div>
    </>
  );
};
