import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import AppLayout from "../layout/AppLayout";

export default function ProtectedRoute({ children, role }) {
  const { user } = useContext(AuthContext);

  // Not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role mismatch → block access
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // Wrap page in global layout
  return <AppLayout>{children}</AppLayout>;
}
