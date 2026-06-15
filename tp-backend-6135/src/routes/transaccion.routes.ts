import { Router } from 'express';
import {
  crearTransaccion,
  obtenerTransacciones,
  obtenerTransaccionesPorEmail,
  obtenerTransaccionesPorIdiomas,
} from '../controllers/transaccion.controller';

const router = Router();

router.post('/', crearTransaccion);
router.get('/', obtenerTransacciones);
router.get('/cliente/:email', obtenerTransaccionesPorEmail);
router.get('/:origen/:destino', obtenerTransaccionesPorIdiomas);

export default router;
