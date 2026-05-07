// routes/cuenta.routes.js
import express from "express";
import {
  crearCuenta,
  login,
  getCuentasByLocal,
  crearCuentaPorAdmin,
  recuperarContrasena,
  getMiCuenta,
  updateMiCuenta, updateSucursalCuenta, deleteCuenta
} from "../controllers/cuenta.controller.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/login", login); // 🔓 pública
router.post("/recuperar", recuperarContrasena);
router.post(
  "/",
  authenticateToken,
  authorizeRoles(1), // solo admin puede crear cuentas
  crearCuenta
);
router.get("/", authenticateToken, authorizeRoles(1), getCuentasByLocal);
router.post("/admin", authenticateToken, authorizeRoles(1), crearCuentaPorAdmin);
router.get( "/me", authenticateToken, getMiCuenta);
router.put( "/me", authenticateToken, updateMiCuenta);
router.patch("/:id/sucursal", authenticateToken, authorizeRoles(1), updateSucursalCuenta);
router.delete("/:id", authenticateToken, authorizeRoles(1), deleteCuenta);

export default router;