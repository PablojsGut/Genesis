import express from "express";
import { getDashboard } from "../controllers/dashboard.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getDashboard);

export default router;