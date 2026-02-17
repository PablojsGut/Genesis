import express from 'express';
import { getCalendarioMes } from '../controllers/calendario.controller.js';

const router = express.Router();

router.get('/:year/:mes', getCalendarioMes);

export default router;
