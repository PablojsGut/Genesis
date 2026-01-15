import express from "express";
import {
  getAllEmpleados,
  getEmpleadoById,
  createEmpleado,
  updateEmpleado,
  deleteEmpleado,
  getDetalleEmpleadosSucursal,
  updateDatosCard
} from "../controllers/empleado.controller.js";

const router = express.Router();

router.get("/", getAllEmpleados);
router.get("/:id", getEmpleadoById);
router.post("/", createEmpleado);
router.put("/:id", updateEmpleado);
router.delete("/:id", deleteEmpleado);
router.get("/detalle/:id", getDetalleEmpleadosSucursal);
router.put("/datos_card/:id", updateDatosCard);

export default router;
