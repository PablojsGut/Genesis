import express from "express";
import {
  getAllFunciones,
  getFuncionById,
  createFuncion,
  updateFuncion,
  deleteFuncion
} from "../controllers/funcion.controller.js";

const router = express.Router();

router.get("/", getAllFunciones);
//router.get("/:id", getFuncionById);
//router.post("/", createFuncion);
//router.put("/:id", updateFuncion);
//router.delete("/:id", deleteFuncion);

export default router;
