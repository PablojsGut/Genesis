import express from "express";
import {
  getRegiones,
  getComunasByRegion,
  getRegionByCodigoComuna
} from "../controllers/region.controller.js";

const router = express.Router();

// Lista de regiones
router.get("/", getRegiones);
// Comunas por región
router.get("/:region/comunas", getComunasByRegion);
// región por código de comuna
router.get("/comuna/:codigo", getRegionByCodigoComuna);

export default router;
