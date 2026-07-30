import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, roles }) => {
  const { loading, authenticated, rol } = useAuth();

  // Mientras se valida la cookie httpOnly contra el backend (bootstrap).
  if (loading) {
    return (
      <div className="container mt-5 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando...
      </div>
    );
  }

  // Sin sesión válida → al login.
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Rol desde el backend (fuente de verdad; ya no se decodifica el JWT en cliente).
  // Recordatorio: este guard es solo UX; la autorización real la impone el backend.
  if (roles && roles.length > 0 && !roles.includes(rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
