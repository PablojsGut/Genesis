import express from "express";
import {
  getAllHorasLibros,
  getHorasLibroById,
  createHorasLibro,
  updateHorasLibro,
  deleteHorasLibro
} from "../controllers/horas_libro.controller.js";

const router = express.Router();

router.get("/", getAllHorasLibros);
router.get("/:id", getHorasLibroById);
router.post("/", createHorasLibro);
router.put("/:id", updateHorasLibro);
router.delete("/:id", deleteHorasLibro);

export default router;
