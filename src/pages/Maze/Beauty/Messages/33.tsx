import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const ThirtyThree: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          пока ты хочешь встречи с ними, ты в безопасности. запомни. просторы
          депрессий. просторы депрессий.
        </div>
      </div>
    </>
  );
};
