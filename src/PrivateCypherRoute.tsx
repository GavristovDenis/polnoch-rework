import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useStore } from "./store/store";

export const PrivateCypherRoute = () => {
  const { passedCypher } = useStore();

  return passedCypher ? <Outlet /> : <Navigate to="/warning" />;
};
