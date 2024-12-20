import { FC, useEffect, useRef } from "react";
import { MessageBoxProps } from "../../../../types/MessageBox";
import Death from "../../../../assets/death.mp3";

export const Thousand: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  const deathAudioRef = useRef(new Audio(Death));
  useEffect(() => {
    deathAudioRef.current.play();
    setTimeout(() => {
      setDialogueStage(1001);
    }, 1000);
  }, []);
  return <></>;
};
