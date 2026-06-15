import Empleado from './Empleado';
import Publicacion from './Publicacion';
import Socio from './Socio';
import Transaccion from './Transaccion';

Empleado.hasMany(Publicacion, {
  foreignKey: 'empleadoId',
  as: 'publicaciones',
});

Publicacion.belongsTo(Empleado, {
  foreignKey: 'empleadoId',
  as: 'empleado',
});

export { Socio, Transaccion, Empleado, Publicacion };
