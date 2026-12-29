import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/hooks/redux";

export function PublicOnlyRoute() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  return isAuthenticated ? (
    <Navigate to="/" replace />
  ) : (
    <Outlet />
  );
}