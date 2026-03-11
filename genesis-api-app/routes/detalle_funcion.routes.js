import express from "express";
import {
  syncFuncionesEmpleado
} from "../controllers/detalle_funcion.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/sync", authorizeRoles(1, 2), syncFuncionesEmpleado);

export default router;
