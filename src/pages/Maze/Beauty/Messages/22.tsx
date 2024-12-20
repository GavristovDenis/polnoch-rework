import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v2.mp3";
export const TwentyTwo: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          худшая участь для свернувшей не в ту сторону души. что я такое? как я
          могу избавиться от этих мучений? я чувствую каждый неосторожный порез.
        </div>
      </div>
    </>
  );
};
