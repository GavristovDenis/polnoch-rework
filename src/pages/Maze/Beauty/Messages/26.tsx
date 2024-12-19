import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentySix: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          в этом месте разумы всех мучеников сплетаются воедино. эта башня -
          величайшая ошибка и самый чудовищный шрам этого города.
        </div>
      </div>
    </>
  );
};
