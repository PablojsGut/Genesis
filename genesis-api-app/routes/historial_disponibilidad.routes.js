import express from "express";
import {
  getAllHistorialDisponibilidades,
  getHistorialDisponibilidadById,
  createHistorialDisponibilidad,
  updateHistorialDisponibilidad,
  deleteHistorialDisponibilidad,
  getDisponibilidadEmpleadoPorFecha
} from "../controllers/historial_disponibilidad.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

//router.get("/", getAllHistorialDisponibilidades);
//router.get("/:id", getHistorialDisponibilidadById);
router.post("/", authorizeRoles(1, 2), createHistorialDisponibilidad);
//router.put("/:id", updateHistorialDisponibilidad);
router.delete("/", authorizeRoles(1, 2), deleteHistorialDisponibilidad);
router.get("/disponibilidad/:id/:fecha", authorizeRoles(1, 2), getDisponibilidadEmpleadoPorFecha);

export default router;