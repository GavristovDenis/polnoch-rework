import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const SixSixSeven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container" onClick={() => setDialogueStage(1000)}>
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          нужный мастер манипуляций. ты же и себя обмануть не можешь. ты
          думаешь, я безумна. ты больше не будешь так думать.
        </div>
      </div>
    </>
  );
};
