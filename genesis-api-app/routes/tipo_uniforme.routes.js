import express from "express";
import {
  getAllTiposUniformes,
  getTipoUniformeById,
  createTipoUniforme,
  updateTipoUniforme,
  deleteTipoUniforme
} from "../controllers/tipo_uniforme.controller.js";

const router = express.Router();

router.get("/", getAllTiposUniformes);
router.get("/:id", getTipoUniformeById);
router.post("/", createTipoUniforme);
router.put("/:id", updateTipoUniforme);
router.delete("/:id", deleteTipoUniforme);

export default router;
