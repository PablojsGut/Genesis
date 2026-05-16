import express from "express";
import {
  crearReglas,
  updateRegla,
  deleteRegla,
  getBySucursal,
} from "../controllers/regla_turno.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/sucursal/:id_sucursal", getBySucursal);
router.post("/", authorizeRoles(1), crearReglas);
router.patch("/:id", authorizeRoles(1), updateRegla);
router.delete("/:id", authorizeRoles(1), deleteRegla);

export default router;