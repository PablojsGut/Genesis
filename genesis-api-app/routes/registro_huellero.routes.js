import express from "express";
import {
  getAllRegistrosHuelleros,
  getRegistroHuelleroById,
  createRegistroHuellero,
  updateRegistroHuellero,
  deleteRegistroHuellero
} from "../controllers/registro_huellero.controller.js";

const router = express.Router();

router.get("/", getAllRegistrosHuelleros);
router.get("/:id", getRegistroHuelleroById);
router.post("/", createRegistroHuellero);
router.put("/:id", updateRegistroHuellero);
router.delete("/:id", deleteRegistroHuellero);

export default router;
