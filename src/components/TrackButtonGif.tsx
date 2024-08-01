import { FC, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

interface TrackButtonProps {
  url: string;
  linkTo: string;
  title: string;
}

export const TrackButtonGif: FC<TrackButtonProps> = ({
  url,
  linkTo,
  title,
}) => {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setHovered(false);
    setClicked(true);

    setTimeout(() => {
      navigate(linkTo);
    }, 1000);
  };
  useEffect(() => {
    setClicked(false);
  }, []);

  return (
    <div className="video_button_container">
      <Link
        to={linkTo}
        className={`link ${clicked ? "clicked" : ""}`} // Исправлено: добавлен правильный синтаксис для класса
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setClicked(false); // Сбрасываем состояние нажатия при уходе мыши
        }}
        onClick={handleClick}
      >
        <img
          src={url}
          alt={title}
          className={`gif_button ${clicked ? "clicked" : ""}`}
        />
        {window.screen.width < 1200 ? (
          clicked && (
            <div className="video_button_content" style={{ opacity: 1 }}>
              <div className="hero-container">
                <h2 className="hero glitch layers" data-text={title}>
                  <span>{title}</span>
                </h2>
              </div>
            </div>
          )
        ) : (
          <div
            className="video_button_content"
            style={{ opacity: hovered ? 1 : 0 }}
          >
            <div className="hero-container">
              <h2 className="hero glitch layers" data-text={title}>
                <span>{title}</span>
              </h2>
            </div>
          </div>
        )}
      </Link>
    </div>
  );
};
