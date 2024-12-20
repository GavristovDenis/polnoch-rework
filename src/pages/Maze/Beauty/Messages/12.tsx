import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v3.mp3";
export const Twelve: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          ты много думаешь. мало слушаешь. ты видел достаточно. ты можешь
          ответить правильно.
        </div>
      </div>
    </>
  );
};
