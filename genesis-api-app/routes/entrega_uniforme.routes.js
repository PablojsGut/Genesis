import express from "express";
import {
  getAllEntregaUniformes,
  getEntregaUniformeById,
  createEntregaUniforme,
  updateEntregaUniforme,
  deleteEntregaUniforme
} from "../controllers/entrega_uniforme.controller.js";

const router = express.Router();

router.get("/", getAllEntregaUniformes);
router.get("/:id", getEntregaUniformeById);
router.post("/", createEntregaUniforme);
router.put("/:id", updateEntregaUniforme);
router.delete("/:id", deleteEntregaUniforme);

export default router;
