import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
interface MessageBoxProps {
  setFadeToBlack: React.Dispatch<React.SetStateAction<boolean>>;
}
export const ThousandOne: FC<MessageBoxProps> = ({ setFadeToBlack }) => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => {
      setFadeToBlack(true);
    }, 1000);
    setTimeout(() => {
      navigate("/game_over");
    }, 3000);
  }, []);
  return <> </>;
};
