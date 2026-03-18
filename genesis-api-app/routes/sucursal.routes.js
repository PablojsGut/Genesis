import express from "express";
import {
  getSucursalesByCuenta,
  getListaSucursales
} from "../controllers/sucursal.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getSucursalesByCuenta);
router.get("/lista/", authorizeRoles(1, 2), getListaSucursales);

export default router;
