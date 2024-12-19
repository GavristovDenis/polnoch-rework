import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Fifteen: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        бродяга
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        продавец
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(16)}
      >
        поэт
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        музыкант
      </div>
    </div>
  );
};
