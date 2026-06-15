import { Router } from 'express';
import {
  buscarPublicaciones,
  crearEmpleado,
  crearPublicacion,
  eliminarPublicacion,
  modificarPublicacion,
  obtenerEmpleadoPorId,
  obtenerEmpleados,
  obtenerPublicaciones,
} from '../controllers/empleado.controller';

const routerEmpleados = Router();
const routerPublicaciones = Router();

routerEmpleados.post('/', crearEmpleado);
routerEmpleados.get('/', obtenerEmpleados);
routerEmpleados.get('/:id', obtenerEmpleadoPorId);

routerPublicaciones.post('/', crearPublicacion);
routerPublicaciones.get('/', obtenerPublicaciones);
routerPublicaciones.get('/buscar', buscarPublicaciones);
routerPublicaciones.post('/buscar', buscarPublicaciones);
routerPublicaciones.put('/:id', modificarPublicacion);
routerPublicaciones.delete('/:id', eliminarPublicacion);

export { routerEmpleados, routerPublicaciones };
