import { useNavigate } from "react-router-dom";

export const GameOver = () => {
  const navigate = useNavigate();
  return (
    <div className="game_over_message">
      <span onClick={() => navigate("/beauty")} className="game_over_text">
        начать заново?
      </span>
    </div>
  );
};
