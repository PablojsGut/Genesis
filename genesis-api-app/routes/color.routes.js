import express from "express";
import {
  getAllColores,
  getColorById,
  createColor,
  updateColor,
  deleteColor
} from "../controllers/color.controller.js";

const router = express.Router();

router.get("/", getAllColores);
router.get("/:id", getColorById);
router.post("/", createColor);
router.put("/:id", updateColor);
router.delete("/:id", deleteColor);

export default router;
