// routes/cuenta.routes.js
import express from "express";
import {
  loginSolicitar,
  loginVerificar,
  logout,
  getCuentasByLocal,
  crearCuentaPorAdmin,
  getMiCuenta,
  updateMiCuenta,
  updateSucursalCuenta,
  deleteCuenta,
} from "../controllers/cuenta.controller.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// 🔓 Públicas: login passwordless en 2 pasos
router.post("/login/solicitar", loginSolicitar);
router.post("/login/verificar", loginVerificar);

// 🔓 Logout: borra la cookie httpOnly. Público a propósito (debe funcionar aunque
// el token ya esté expirado).
router.post("/logout", logout);

// 🔒 Admin
router.get("/", authenticateToken, authorizeRoles(1), getCuentasByLocal);
router.post("/admin", authenticateToken, authorizeRoles(1), crearCuentaPorAdmin);
router.patch("/:id/sucursal", authenticateToken, authorizeRoles(1), updateSucursalCuenta);
router.delete("/:id", authenticateToken, authorizeRoles(1), deleteCuenta);

// 🔒 Mi cuenta
router.get("/me", authenticateToken, getMiCuenta);
router.put("/me", authenticateToken, updateMiCuenta);

export default router;