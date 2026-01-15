import express from "express";
import {
  getAllDetalleFunciones,
  getDetalleFuncionById,
  createDetalleFuncion,
  updateDetalleFuncion,
  deleteDetalleFuncion
} from "../controllers/detalle_funcion.controller.js";

const router = express.Router();

router.get("/", getAllDetalleFunciones);
router.get("/:id", getDetalleFuncionById);
router.post("/", createDetalleFuncion);
router.put("/:id", updateDetalleFuncion);
router.delete("/:id", deleteDetalleFuncion);

export default router;
