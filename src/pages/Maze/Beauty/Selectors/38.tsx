import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const ThirtyEight: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(670)}
      >
        ты всё так же прекрасна
      </div>
      <div
        style={{ cursor: "pointer" }}
        className="maze_main_button_text"
        onClick={() => setDialogueStage(39)}
      >
        на нём твоя бровь немного тоньше
      </div>
    </div>
  );
};
