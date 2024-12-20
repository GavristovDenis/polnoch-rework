import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v2.mp3";
export const Seven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
  return (
    <>
      <div className="message_container">
        <div className="message_speaker">Красота</div>
        <div
          className="message_box"
          onClick={() => setDialogueStage((prev) => prev + 1)}
        >
          я знаю. я сразу чувсвтую лишних. нужный не оказался бы здесь. лишний
          страдает. я чувствую тех, кто страдает. но ты связан с ним. он нужный.
          ты лишний. ты в клетке. он на свободе.
        </div>
      </div>
    </>
  );
};
