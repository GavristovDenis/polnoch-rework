import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageBoxPropsFadeToBlack } from "../../../../types/MessageBox";

export const ThousandOne: FC<MessageBoxPropsFadeToBlack> = ({
  setFadeToBlack,
}) => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => {
      setFadeToBlack(true);
    }, 1000);
    setTimeout(() => {
      navigate("/game_over");
    }, 5000);
  }, []);
  return <> </>;
};
