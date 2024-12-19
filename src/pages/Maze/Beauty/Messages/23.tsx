import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const TwentyThree: FC<MessageBoxProps> = ({ setDialogueStage }) => {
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
          я вижу, я кричу, я молю. но руки слушаются кого-то другого. я - брак.
          я - испорченная деталь. но испорченные детали выкидывают.
        </div>
      </div>
    </>
  );
};
