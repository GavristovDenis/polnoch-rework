import { useState, FC, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/store";
import cypherAudio from "../../assets/locking-door-with-handle_gkoclrnd.mp3";
import cypherOpenAudio from "../../assets/cypherOpen.mp3";
import cypherCloseAudio from "../../assets/cypherClose.mp3";
import walkingAudio from "../../assets/walkingSound.mp3";
export const Cypher: FC = () => {
  const [cypherValue, setCypherValue] = useState<string[]>(["", "", "", ""]);
  const [opacity, setOpacity] = useState(0);
  const [fadeToBlack, setFadeToBlack] = useState(false);
  const [cypherOpen, setCypherOpen] = useState(false);
  const { setPassedCypher } = useStore();
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const audioRefCypher = useRef(new Audio(cypherOpenAudio));
  const audioRefCypherClose = useRef(new Audio(cypherCloseAudio));
  const audioRefWalking = useRef(new Audio(walkingAudio));
  const handleChange = (index: number, value: string) => {
    const newValues = [...cypherValue];
    newValues[index] = value.toLowerCase();
    setCypherValue(newValues);
  };
  const handleOpenCypher = () => {
    audioRefCypher.current.play();
    setCypherOpen(true);
  };
  const handleCloseCypher = () => {
    audioRefCypherClose.current.play();
    setCypherOpen(false);
  };
  const handleGoAway = () => {
    audioRefWalking.current.play();
    setFadeToBlack(true);
    setTimeout(() => {
      navigate("/reader");
    }, 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (cypherValue.join("").length === 4) {
      if (cypherValue.join("") === "црбр") {
        if (audioRef.current) {
          audioRef.current.play().catch((error) => {
            console.error("Error playing audio:", error);
          });
          setFadeToBlack(true);
        }

        setTimeout(() => {
          setPassedCypher(true);
          navigate("/light");
        }, 3000);
      } else {
        audioRefCypherClose.current.play();
        setCypherValue(["", "", "", ""]);
      }
    }
  }, [cypherValue, setPassedCypher, navigate, setCypherValue]);

  return (
    <div
      className="cypher_bg"
      style={{
        opacity: fadeToBlack ? 0 : opacity,
        backgroundColor: fadeToBlack ? "black" : "transparent",
        position: "relative", // Позволяет позиционировать дочерние элементы относительно этого контейнера
      }}
    >
      <audio ref={audioRef} src={cypherAudio} />

      {/* Затемняющий слой */}
      {cypherOpen && (
        <div
          className="overlay"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)", // Полупрозрачный черный цвет
            zIndex: 0, // Слой под инпутами и кнопкой
          }}
        />
      )}

      {cypherOpen ? (
        <div
          className="cypher_container"
          style={{ position: "relative", zIndex: 1 }}
        >
          <div className="pin-code">
            {cypherValue.map((value, index) => (
              <input
                className="pin_input"
                key={index}
                maxLength={1}
                value={value.toLowerCase()}
                onChange={(e) => handleChange(index, e.target.value)}
                ref={(el) => (inputRefs.current[index] = el)}
              />
            ))}
          </div>
          <div className="cypher_text1" onClick={handleCloseCypher}>
            закрыть
          </div>
        </div>
      ) : (
        <div className="cypher_opener" onClick={handleOpenCypher} />
      )}

      {!cypherOpen && (
        <div className="cypher_text" onClick={handleGoAway}>
          сбежать
        </div>
      )}
    </div>
  );
};
