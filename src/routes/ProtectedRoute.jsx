import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const auth = localStorage.getItem("token");

  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  // if (!allowedRoles.includes(auth.role)) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return children;
}