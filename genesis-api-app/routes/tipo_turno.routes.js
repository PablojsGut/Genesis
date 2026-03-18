import express from "express";
import {
  getTiposTurno
} from "../controllers/tipo_turno.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getTiposTurno);

export default router;
