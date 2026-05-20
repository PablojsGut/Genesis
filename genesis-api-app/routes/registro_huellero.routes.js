import express from "express";
import { importarRegistros, getRegistrosPorRango } from "../controllers/registro_huellero.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/importar", authorizeRoles(1, 2), importarRegistros);
router.get("/rango", authorizeRoles(1, 2), getRegistrosPorRango);

export default router;
