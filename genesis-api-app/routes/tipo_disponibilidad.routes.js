import express from "express";
import {
  getAllTiposDisponibilidades,
  getTipoDisponibilidadById,
  createTipoDisponibilidad,
  updateTipoDisponibilidad,
  deleteTipoDisponibilidad
} from "../controllers/tipo_disponibilidad.controller.js";

const router = express.Router();

router.get("/", getAllTiposDisponibilidades);
//router.get("/:id", getTipoDisponibilidadById);
//router.post("/", createTipoDisponibilidad);
//router.put("/:id", updateTipoDisponibilidad);
//router.delete("/:id", deleteTipoDisponibilidad);

export default router;
