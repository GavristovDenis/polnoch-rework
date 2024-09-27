import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useStore } from "./store/store";

export const PrivateCypherRoute = () => {
  const { didEnter } = useStore();

  return didEnter ? <Outlet /> : <Navigate to="/warning" />;
};
