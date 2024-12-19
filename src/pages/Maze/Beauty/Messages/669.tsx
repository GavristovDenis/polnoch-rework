import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const SixSixNine: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container" onClick={() => setDialogueStage(1000)}>
        <div className="message_speaker">Красота</div>
        <div className="message_box">я ненавижу свою мать.</div>
      </div>
    </>
  );
};
