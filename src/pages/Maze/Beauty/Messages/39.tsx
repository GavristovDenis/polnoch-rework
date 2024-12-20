import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v3.mp3";
export const ThirtyNine: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
  return (
    <>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          что? о боже. нет, я всегда следила за бровями. ты врёшь... ты...
          нет... мне нужно срочно найти зеркало. срочно найти зеркало. срочно
          найти зеркало.
        </div>
      </div>
    </>
  );
};
