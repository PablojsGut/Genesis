// middleware/auth.js
import jwt from "jsonwebtoken";

// Extrae el JWT de la cookie httpOnly (mecanismo principal) o, como fallback de
// transición, de la cabecera Authorization: Bearer. Retirar el fallback una vez
// que TODO el frontend use la cookie. No se usa cookie-parser: parseamos la
// cabecera Cookie a mano para no añadir dependencias.
const getTokenFromRequest = (req) => {
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    for (const part of cookieHeader.split(";")) {
      const eq = part.indexOf("=");
      if (eq === -1) continue;
      const name = part.slice(0, eq).trim();
      if (name === "token") {
        return decodeURIComponent(part.slice(eq + 1).trim());
      }
    }
  }

  const authHeader = req.headers["authorization"];
  if (authHeader) return authHeader.split(" ")[1] || null;

  return null;
};

export const authenticateToken = (req, res, next) => {
  const token = getTokenFromRequest(req);

  if (!token)
    return res.status(401).json({ error: "Token requerido" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err)
      return res.status(403).json({ error: "Token inválido o expirado" });

    req.user = user;
    next();
  });
};
