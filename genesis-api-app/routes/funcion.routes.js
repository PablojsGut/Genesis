import express from "express";
import {
  getAllFunciones
} from "../controllers/funcion.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getAllFunciones);

export default router;
