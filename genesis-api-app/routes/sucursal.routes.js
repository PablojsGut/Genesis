import express from "express";
import {
  getAllSucursales,
  getSucursalById,
  createSucursal,
  updateSucursal,
  deleteSucursal
} from "../controllers/sucursal.controller.js";

const router = express.Router();

router.get("/", getAllSucursales);
//router.get("/:id", getSucursalById);
//router.post("/", createSucursal);
//router.put("/:id", updateSucursal);
//router.delete("/:id", deleteSucursal);

export default router;
