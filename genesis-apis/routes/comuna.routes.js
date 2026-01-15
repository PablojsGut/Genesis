import express from "express";
import {
  getComunaByCodigo
} from "../controllers/comuna.controller.js";

const router = express.Router();

// Obtener comuna por código
router.get("/:codigo", getComunaByCodigo);

export default router;
