import { Router } from 'express';
import {
  crearSocio,
  eliminarSocio,
  modificarSocio,
  obtenerSocios,
  obtenerSociosActivos,
} from '../controllers/socio.controller';

const router = Router();

router.post('/', crearSocio);
router.get('/', obtenerSocios);
router.get('/activos', obtenerSociosActivos);
router.put('/:id', modificarSocio);
router.delete('/:id', eliminarSocio);

export default router;
