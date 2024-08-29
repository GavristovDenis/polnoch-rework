import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/not_found");
  });
  return (
    <div>
      Polnoch City Surveliance Software [Version 10.0.19045.3570]
      <br />
      <br />
      <span>-- ОШИБКА. ДАННЫЕ ОТСУТСТВУЮТ --</span>
    </div>
  );
};
