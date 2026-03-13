import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
  children?: ReactNode; // make children optional
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = !!localStorage.getItem("token");
  // const isAuthenticated = true

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Case 1: when used with explicit children
  if (children) {
    return <>{children}</>;
  }

  // Case 2: when used as a parent route wrapper
  return <Outlet />;
}
