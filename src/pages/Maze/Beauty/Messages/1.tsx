import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const One: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div
      className="message_container"
      onClick={() => setDialogueStage((prev) => prev + 1)}
    >
      <div className="message_speaker">Красота</div>
      <div className="message_box">
        ещё один. ещё один. те были слишком внимательными. те видели то, что не
        положено. те думали о том, о чём не следовало. те встретили их и больше
        уже никого не встретят.
      </div>
    </div>
  );
};
