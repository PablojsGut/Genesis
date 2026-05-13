import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth/isTokenExpired";
import { getTokenPayload } from "../utils/auth/getTokenPayload";

const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem("token");

  // Sin token o expirado → al login
  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  // Si la ruta restringe por rol, validar contra el JWT firmado
  // (NO contra localStorage.user, que es manipulable).
  if (roles && roles.length > 0) {
    const payload = getTokenPayload();

    if (!payload || !roles.includes(payload.rol)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;