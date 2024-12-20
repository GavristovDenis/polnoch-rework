import { FC } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
export const Ten: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div className="message_container">
        <div
          className="message_back_button"
          onClick={() => setDialogueStage((prev) => prev - 1)}
        >
          {"<"}
        </div>
        <div className="message_speaker">Красота</div>
        <div
          className="message_box"
          onClick={() => setDialogueStage((prev) => prev + 1)}
        >
          она всё знала, она видела, как я схожу с ума, и молча улыбалась. кем
          надо быть, чтобы продать родную дочь.
        </div>
      </div>
    </>
  );
};
