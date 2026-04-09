// routes/horas_libro.routes.js
import express from "express";
import {
  getHorasLibroPorCuentaMes,
  createHorasLibro,
  updateHorasLibro,
  deleteHorasLibro
} from "../controllers/horas_libro.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/",    authorizeRoles(1, 2), getHorasLibroPorCuentaMes);
router.post("/",   authorizeRoles(1, 2), createHorasLibro);
router.put("/",    authorizeRoles(1, 2), updateHorasLibro);
router.delete("/", authorizeRoles(1, 2), deleteHorasLibro);

export default router;