// routes/cuenta.routes.js
import express from "express";
import {
  crearCuenta,
  login,
  getCuentasByLocal,
  crearCuentaPorAdmin
} from "../controllers/cuenta.controller.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/login", login); // 🔓 pública
router.post(
  "/",
  authenticateToken,
  authorizeRoles(1), // solo admin puede crear cuentas
  crearCuenta
);
router.get("/", authenticateToken, authorizeRoles(1), getCuentasByLocal);
router.post("/admin", authenticateToken, authorizeRoles(1), crearCuentaPorAdmin);

export default router;