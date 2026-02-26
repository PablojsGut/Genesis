// routes/cuenta.routes.js
import express from "express";
import {
  crearCuenta,
  login
} from "../controllers/cuenta.controller.js";

const router = express.Router();

// 🔐 Crear cuenta
router.post("/", crearCuenta);
// 🔐 Login
router.post("/login", login);

export default router;