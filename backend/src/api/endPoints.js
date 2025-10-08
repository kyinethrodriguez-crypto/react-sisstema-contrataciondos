import express from 'express';
import { login, registro } from '../controllers/usuarioController.js';

const router = express.Router();

router.post('/login', login);
router.post('/registro', registro);
// router.post('/crearCurriculum', crearCurriculum);
// router.post('/vacanteDisponible', vacanteDisponible);

export default router;



