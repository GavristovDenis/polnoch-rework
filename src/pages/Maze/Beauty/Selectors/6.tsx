import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Six: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <div className="message_selector">
      <div style={{ cursor: "pointer" }} className="maze_main_button_text">
        нужный
      </div>
      <div style={{ cursor: "pointer" }} className="maze_main_button_text">
        лишний
      </div>
    </div>
  );
};
