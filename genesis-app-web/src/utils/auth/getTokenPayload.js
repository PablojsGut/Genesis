// src/utils/auth/getTokenPayload.js
// Decodifica el payload del JWT guardado en localStorage.
// Esta es la ÚNICA fuente confiable de rol/local en el frontend:
// el JWT está firmado, el usuario no puede modificarlo sin invalidar
// la firma (que valida el backend).
export const getTokenPayload = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return JSON.parse(atob(token.split(".")[1]));
    // Retorna { id, rol, local, exp, iat }
  } catch (error) {
    return null;
  }
};