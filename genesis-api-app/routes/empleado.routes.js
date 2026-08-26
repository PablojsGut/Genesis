import express from "express";
import {
  getDetalleEmpleadosSucursal,
  updateDatosCard,
  updateDireccionCard,
  updateCotizacion,
  updateEstado,
  updateSucursal,
  createEmpleadoCompleto,
  getCumpleaniosMes,
  getEmpleadoFiltroTurno,
  updateLocalCard
} from "../controllers/empleado.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

//router.get("/", getAllEmpleados);
//router.get("/:id", getEmpleadoById);
//router.post("/", createEmpleado);
//router.put("/:id", updateEmpleado);
//router.delete("/:id", deleteEmpleado);
router.get("/detalle", authorizeRoles(1, 2), getDetalleEmpleadosSucursal);
router.put("/datos_card/:id", authorizeRoles(1, 2), updateDatosCard);
router.put("/direccion_card/:id", authorizeRoles(1, 2), updateDireccionCard);
router.put("/cotizacion/:id", authorizeRoles(1, 2), updateCotizacion);
router.put("/estado/:id", authorizeRoles(1, 2), updateEstado);
router.put("/sucursal/:id", authorizeRoles(1, 2), updateSucursal);
router.post("/", authorizeRoles(1, 2), createEmpleadoCompleto);
router.get('/cumpleanios/:mes', authorizeRoles(1, 2), getCumpleaniosMes);
router.get("/filtro-turno", authorizeRoles(1, 2), getEmpleadoFiltroTurno);
router.put("/local_card/:id", authorizeRoles(1, 2), updateLocalCard);

export default router;
