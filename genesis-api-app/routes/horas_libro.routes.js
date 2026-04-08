// route
import express from "express";
import { getHorasLibroPorCuentaMes } from "../controllers/horas_libro.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getHorasLibroPorCuentaMes);

export default router;