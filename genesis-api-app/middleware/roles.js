// middleware/roles.js
export const authorizeRoles = (...rolesPermitidos) => {
  return (req, res, next) => {

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({ error: "No autorizado" });
    }

    next();
  };
};