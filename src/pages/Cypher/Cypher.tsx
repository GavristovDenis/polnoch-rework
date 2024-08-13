/* eslint-disable react-hooks/exhaustive-deps */
import { useState, FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/store";
export const Cypher: FC = () => {
  const [cypherValue, setCypherValue] = useState<string[]>(["", "", "", ""]);
  const { setPassedCypher } = useStore();
  const navigate = useNavigate();
  const handleChange = (index: number, value: string) => {
    const newValues = [...cypherValue];
    newValues[index] = value.toLowerCase();
    setCypherValue(newValues);
  };
  console.log(cypherValue.join(""));
  useEffect(() => {
    if (cypherValue.join("") == "ашэр") {
      setPassedCypher(true);
      navigate("/asher");
    }
  }, [cypherValue]);
  return (
    <div className="cypher_container">
      <div className="pin-code">
        {cypherValue.map((value, index) => (
          <input
            key={index}
            maxLength={1}
            value={value.toLowerCase()}
            onChange={(e) => handleChange(index, e.target.value)}
          />
        ))}
      </div>
      <span className="cypher_hidden_text">ашэр</span>
    </div>
  );
};
