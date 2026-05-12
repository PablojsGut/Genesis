import express from "express";
import { importarRegistros } from "../controllers/registro_huellero.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/importar", authorizeRoles(1, 2), importarRegistros);

export default router;
