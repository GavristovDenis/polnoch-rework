import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentyTwo: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
