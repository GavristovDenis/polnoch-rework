import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Sound from "../../../../assets/v1.mp3";
export const Thirty: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const soundRef = useRef(new Audio(Sound));
  useEffect(() => {
    soundRef.current.play();
  }, []);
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
          это ложь. подделка. они одно целое. двухглавый монстр, порождённый
          неопределённостью. самолюбие притягивает самообман. так сильно хотел
          силы, но в глубине души прятал борьбу двух противоположностей.
        </div>
      </div>
    </>
  );
};
