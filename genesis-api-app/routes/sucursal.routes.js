import express from "express";
import {
  getSucursalesByCuenta,
  getListaSucursales,
  getSucursalesByLocal,
  updateSucursal
} from "../controllers/sucursal.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getSucursalesByCuenta);
router.get("/lista/", authorizeRoles(1, 2), getListaSucursales);
router.get("/por-local", authorizeRoles(1, 2), getSucursalesByLocal);
router.put("/:id", authorizeRoles(1), updateSucursal);

export default router;
