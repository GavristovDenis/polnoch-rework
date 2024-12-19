import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentySeven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          мне тяжело сохранять едва здравый рассудок, я начинаю вспоминать.
          слушай внимательно. ты должен найти просторы депрессий.
        </div>
      </div>
    </>
  );
};
