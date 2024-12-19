import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Eighteen: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        ластик
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        скальпель
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        макияж
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(19)}
      >
        кухонный нож
      </div>
    </div>
  );
};
