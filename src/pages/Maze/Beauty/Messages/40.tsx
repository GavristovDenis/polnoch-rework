import { FC, useEffect, useRef } from "react";
import { MessageBoxPropsPause } from "../../../../types/MessageBox";
import DoorOpen from "../../../../assets/locking-door-with-handle_gkoclrnd.mp3";
export const Forty: FC<MessageBoxPropsPause> = ({
  setDialogueStage,
  handlePause,
}) => {
  const doorOpenAudioRef = useRef(new Audio(DoorOpen));
  useEffect(() => {
    doorOpenAudioRef.current.play();
    handlePause();
  }, []);
  return (
    <>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_box">Красота уходит, дверь открывается.</div>
      </div>
    </>
  );
};
