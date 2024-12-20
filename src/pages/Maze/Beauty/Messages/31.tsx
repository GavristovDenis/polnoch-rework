import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v1.mp3";
export const ThirtyOne: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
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
          она - спасает, он - разрушает. эта борьба расколола его душу на две
          половины. так он стал близнецами. поэтому они не покидают башню.
        </div>
      </div>
    </>
  );
};
