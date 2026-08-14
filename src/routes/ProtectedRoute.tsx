import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
  children: ReactNode;
};

// mirrors the old dashboard.js's guard: "if (!sessionStorage.getItem('loggedInUser'))
// redirect to login.html" - wraps the whole dashboard route group so every
// page inside it requires a real login first
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const loggedInUser = sessionStorage.getItem("loggedInUser");

  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}