import express from "express";
import {
  crearRegla,
  updateRegla,
  deleteRegla,
  getBySucursal,
} from "../controllers/regla_turno.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/sucursal/:id_sucursal", authorizeRoles(1, 2), getBySucursal);
router.post("/", authorizeRoles(1,2), crearRegla);
router.patch("/:id", authorizeRoles(1,2), updateRegla);
router.delete("/:id", authorizeRoles(1,2), deleteRegla);

export default router;