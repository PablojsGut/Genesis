import express from "express";
import {
  getAllDetalleFunciones,
  getDetalleFuncionById,
  createDetalleFuncion,
  updateDetalleFuncion,
  deleteDetalleFuncion,
  syncFuncionesEmpleado
} from "../controllers/detalle_funcion.controller.js";

const router = express.Router();

//router.get("/", getAllDetalleFunciones);
//router.get("/:id", getDetalleFuncionById);
//router.post("/", createDetalleFuncion);
//router.put("/:id", updateDetalleFuncion);
//router.delete("/:id", deleteDetalleFuncion);
router.post("/sync", syncFuncionesEmpleado);

export default router;
