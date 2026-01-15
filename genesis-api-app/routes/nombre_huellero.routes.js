import express from "express";
import {
  getAllNombresHuelleros,
  getNombreHuelleroById,
  createNombreHuellero,
  updateNombreHuellero,
  deleteNombreHuellero
} from "../controllers/nombre_huellero.controller.js";

const router = express.Router();

router.get("/", getAllNombresHuelleros);
router.get("/:id", getNombreHuelleroById);
router.post("/", createNombreHuellero);
router.put("/:id", updateNombreHuellero);
router.delete("/:id", deleteNombreHuellero);

export default router;
