import express from "express";
import {
  getAllHistorialDisponibilidades,
  getHistorialDisponibilidadById,
  createHistorialDisponibilidad,
  updateHistorialDisponibilidad,
  deleteHistorialDisponibilidad,
  getDisponibilidadEmpleadoPorFecha
} from "../controllers/historial_disponibilidad.controller.js";

const router = express.Router();

//router.get("/", getAllHistorialDisponibilidades);
//router.get("/:id", getHistorialDisponibilidadById);
//router.post("/", createHistorialDisponibilidad);
//router.put("/:id", updateHistorialDisponibilidad);
//router.delete("/:id", deleteHistorialDisponibilidad);
router.get("/disponibilidad/:id/:fecha", getDisponibilidadEmpleadoPorFecha);

export default router;
