import { useState, FC, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/store";
import cypherAudio from "../../assets/ancient_game_dungeon_unlock_1.mp3";

export const Cypher: FC = () => {
  const [cypherValue, setCypherValue] = useState<string[]>(["", "", "", ""]);
  const { setPassedCypher } = useStore();
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null); // Указываем тип
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]); // Рефы для инпутов

  const handleChange = (index: number, value: string) => {
    const newValues = [...cypherValue];
    newValues[index] = value.toLowerCase();
    setCypherValue(newValues);
  };

  useEffect(() => {
    if (cypherValue.join("") === "ашэр") {
      if (audioRef.current) {
        // Проверяем, что audioRef.current не null
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error);
        });
      }
      inputRefs.current.forEach((input) => {
        if (input) {
          input.blur();
        }
      });
      setTimeout(() => {
        setPassedCypher(true);
        navigate("/asher");
      }, 5000);
    }
  }, [cypherValue, setPassedCypher, navigate]); // Добавляем зависимости

  return (
    <div className="bg">
      <audio ref={audioRef} src={cypherAudio} />
      <div className="cypher_container">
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
        <span className="cypher_hidden_text">ашэр</span>
      </div>
    </div>
  );
};
