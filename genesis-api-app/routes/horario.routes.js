import express from "express";
import {
  getHorariosPorFiltro,
  createHorario,
  updateHorario,
  deleteHorario,
  getHorariosSemana,
  getHorariosEmpleadoFecha,
  getReglasLaborales,
  getDomingosMesEmpleado
} from "../controllers/horario.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/",        authorizeRoles(1, 2), getHorariosPorFiltro);
router.post("/",       authorizeRoles(1, 2), createHorario);
router.put("/",        authorizeRoles(1, 2), updateHorario);
router.delete("/",     authorizeRoles(1, 2), deleteHorario);
router.get("/semana", authorizeRoles(1, 2), getHorariosSemana);
router.get("/empleado-fecha", authorizeRoles(1, 2), getHorariosEmpleadoFecha);
router.get("/reglas-laborales", authorizeRoles(1, 2), getReglasLaborales);
router.get("/domingos-mes-empleado", authorizeRoles(1, 2), getDomingosMesEmpleado);

export default router;