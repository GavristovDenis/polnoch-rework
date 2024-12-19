import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Nine: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          он прошлое, он непрощёный, он непреодолимый. если ты его позвал, он
          уже никогда тебя не покинет. он моё начало. он был с ней заодно.
        </div>
      </div>
    </>
  );
};
