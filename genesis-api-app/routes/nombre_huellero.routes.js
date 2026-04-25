// routes/huellero.router.js
import express from "express";
import {
  createNombreHuellero,
  updateNombreHuellero,
  deleteNombreHuellero
} from "../controllers/nombre_huellero.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/", authorizeRoles(1, 2), createNombreHuellero);
router.put("/:id", authorizeRoles(1, 2), updateNombreHuellero);
router.delete("/:id", authorizeRoles(1, 2), deleteNombreHuellero);

export default router;