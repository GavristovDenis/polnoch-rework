import { FC, useEffect } from "react";
interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}
export const Thousand: FC<MessageBoxProps> = ({ setDialogueStage }) => {
  useEffect(() => {
    setTimeout(() => {
      setDialogueStage(1001);
    }, 1000);
  }, []);
  return <></>;
};
