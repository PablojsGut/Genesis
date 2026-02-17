import express from "express";
import {
  getAllEmpleados,
  getEmpleadoById,
  createEmpleado,
  updateEmpleado,
  deleteEmpleado,
  getDetalleEmpleadosSucursal,
  updateDatosCard,
  updateDireccionCard,
  updateCotizacion,
  updateSucursal,
  createEmpleadoCompleto,
  getCumpleaniosMes
} from "../controllers/empleado.controller.js";

const router = express.Router();

//router.get("/", getAllEmpleados);
//router.get("/:id", getEmpleadoById);
//router.post("/", createEmpleado);
//router.put("/:id", updateEmpleado);
//router.delete("/:id", deleteEmpleado);
router.get("/detalle/:id", getDetalleEmpleadosSucursal);
router.put("/datos_card/:id", updateDatosCard);
router.put("/direccion_card/:id", updateDireccionCard);
router.put("/cotizacion/:id", updateCotizacion);
router.put("/sucursal/:id", updateSucursal);
router.post("/", createEmpleadoCompleto);
router.get('/cumpleanios/:mes', getCumpleaniosMes);

export default router;
