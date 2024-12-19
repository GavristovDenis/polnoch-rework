import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const SixSixSeven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container" onClick={() => setDialogueStage(1000)}>
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          нужный мастер манипуляций. ты же и себя обмануть не можешь. ты
          думаешь, я безумна. я думаю, ты покойник
        </div>
      </div>
    </>
  );
};
