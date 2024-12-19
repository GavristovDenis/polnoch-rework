import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Sixteen: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          ты ценишь все детали, ведь никогда не знаешь, какая из них сможет
          спасти твою жизнь. в этот раз ты не ошибся. но сейчас мы узнаем, чем
          знания отличаются от везения
        </div>
      </div>
    </>
  );
};
