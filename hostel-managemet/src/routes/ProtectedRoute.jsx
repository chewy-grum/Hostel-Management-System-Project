import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // role mismatch
  if (allowedRoles && !allowedRoles.includes(role)) {
    // send user to their correct dashboard instead of home
    if (role === "admin") return <Navigate to="/admin-dashboard" replace />;
    if (role === "warden") return <Navigate to="/warden-dashboard" replace />;
    if (role === "student") return <Navigate to="/student_portal" replace />;

    return <Navigate to="/" replace />;
  }

  return children;
}