import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const ThirtySix: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        *сбежать*
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(668)}
      >
        я хочу, чтобы ты отпустила меня
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(669)}
      >
        твоя мать отправила меня сюда
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(37)}
      >
        я видел твой портрет
      </div>
    </div>
  );
};
