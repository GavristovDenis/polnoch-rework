import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentyFive: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
        <div className="message_speaker">...</div>
        <div className="message_box">
          чтобы выбраться, тебе нужно полюбить себя такой. прости, я будто
          почувствовал, что ты говоришь моими губами.
        </div>
      </div>
    </>
  );
};
