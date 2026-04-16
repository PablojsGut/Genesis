// routes/combo.routes.js
import express from "express";
import { getEmpleadosCombo, getComboPantallaEmpleados } from "../controllers/combo.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/empleados", authorizeRoles(1, 2), getEmpleadosCombo);
router.get("/pantalla-empleados", authorizeRoles(1, 2), getComboPantallaEmpleados);

export default router;