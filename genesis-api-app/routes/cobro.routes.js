import express from "express";
import { authorizeRoles } from "../middleware/roles.js";
import {
    getPendientes,
    getHistorial,
    pagar,
} from "../controllers/cobro.controller.js";

const router = express.Router();
router.get("/pendientes", authorizeRoles(1), getPendientes);
router.get("/historial", authorizeRoles(1), getHistorial);
router.post("/:id_cobro/pagar", authorizeRoles(1), pagar);

export default router;