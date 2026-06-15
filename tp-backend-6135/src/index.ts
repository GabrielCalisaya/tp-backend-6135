import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/database';
import './models/index';
import socioRoutes from './routes/socio.routes';
import transaccionRoutes from './routes/transaccion.routes';
import { routerEmpleados, routerPublicaciones } from './routes/empleado.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    mensaje: 'API TP Backend 6135',
    endpoints: {
      socios: '/api/socios',
      transacciones: '/api/transacciones',
      empleados: '/api/empleados',
      publicaciones: '/api/publicaciones',
    },
  });
});

app.use('/api/socios', socioRoutes);
app.use('/api/transacciones', transaccionRoutes);
app.use('/api/empleados', routerEmpleados);
app.use('/api/publicaciones', routerPublicaciones);

const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexion a PostgreSQL establecida.');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error);
    process.exit(1);
  }
};

iniciarServidor();
