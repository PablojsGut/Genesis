import express from "express";
import {
  getSucursalesByCuenta,
  getListaSucursales,
  getSucursalesByLocal,
  updateSucursal,
  createSucursal,
  deleteSucursal
} from "../controllers/sucursal.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getSucursalesByCuenta);
router.get("/lista/", authorizeRoles(1, 2), getListaSucursales);
router.get("/por-local", authorizeRoles(1, 2), getSucursalesByLocal);
router.put("/:id", authorizeRoles(1), updateSucursal);
router.post("/", authorizeRoles(1), createSucursal);
router.delete("/:id", authorizeRoles(1), deleteSucursal);

export default router;
