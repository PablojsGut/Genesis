import express from "express";
import {
  getAllUniformes,
  getUniformeById,
  createUniforme,
  updateUniforme,
  deleteUniforme
} from "../controllers/uniforme.controller.js";

const router = express.Router();

router.get("/", getAllUniformes);
router.get("/:id", getUniformeById);
router.post("/", createUniforme);
router.put("/:id", updateUniforme);
router.delete("/:id", deleteUniforme);

export default router;
