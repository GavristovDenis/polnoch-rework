import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentyOne: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        ты умрёшь
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(22)}
      >
        ты будешь жить вечно
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        ты захочешь жить
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        они умрут
      </div>
    </div>
  );
};
