import express from "express";
import {
  getHorariosPorFiltro,
  createHorario,
  updateHorario,
  deleteHorario
} from "../controllers/horario.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/",        authorizeRoles(1, 2), getHorariosPorFiltro);
router.post("/",       authorizeRoles(1, 2), createHorario);
router.put("/",        authorizeRoles(1, 2), updateHorario);
router.delete("/",     authorizeRoles(1, 2), deleteHorario);

export default router;