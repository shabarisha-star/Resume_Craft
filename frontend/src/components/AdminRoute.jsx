import { Navigate } from "react-router-dom";
import { getToken, isAdmin } from "../services/tokenService";

export default function AdminRoute({ children }) {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!isAdmin()) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}