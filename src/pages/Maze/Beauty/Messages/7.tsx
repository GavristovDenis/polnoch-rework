import { FC } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Seven: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  return (
    <>
      <div
        className="message_container"
        onClick={() => setDialogueStage((prev) => prev + 1)}
      >
        <div className="message_speaker">Красота</div>
        <div className="message_box">
          я знаю. я сразу чувсвтую лишних. нужный не оказался бы здесь. лишний
          страдает. я чувствую тех, кто страдает. но ты связан с ним. он нужный.
          ты лишний. ты в клетке. он на свободе.
        </div>
      </div>
    </>
  );
};
