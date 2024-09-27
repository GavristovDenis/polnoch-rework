import { useNavigate } from "react-router-dom";

export const BadEnding = () => {
  const navigate = useNavigate();
  return (
    <div className="not_available_container">
      <div className="hero-container">
        <h2 className="hero glitch layers" data-text="ты сбежал, но ненадолго">
          <span className="maze_text" onClick={() => navigate("/maze")}>
            ты сбежал, но ненадолго
          </span>
        </h2>
        <br />
        <h2 className="hero glitch layers" data-text="попробовать ещё раз?">
          <span className="maze_text" onClick={() => navigate("/maze")}>
            попробовать ещё раз?
          </span>
        </h2>
      </div>
    </div>
  );
};
