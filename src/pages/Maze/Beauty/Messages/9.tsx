import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v1.mp3";
export const Nine: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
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
          он прошлое, он непрощённый, он непреодолимый. если ты его позвал, он
          уже никогда тебя не покинет. он моё начало. он был с ней заодно.
        </div>
      </div>
    </>
  );
};
