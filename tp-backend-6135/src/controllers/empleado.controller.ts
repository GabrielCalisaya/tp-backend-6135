import { Request, Response } from 'express';
import { Op } from 'sequelize';
import Empleado from '../models/Empleado';
import Publicacion from '../models/Publicacion';
import { EmpleadoCreationAttributes } from '../types/empleado.types';
import { PublicacionCreationAttributes } from '../types/publicacion.types';

export const crearEmpleado = async (req: Request, res: Response) => {
  try {
    const datos: EmpleadoCreationAttributes = req.body;
    const empleado = await Empleado.create(datos);
    res.status(201).json(empleado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al dar de alta el empleado', error });
  }
};

export const obtenerEmpleados = async (_req: Request, res: Response) => {
  try {
    const empleados = await Empleado.findAll();
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener empleados', error });
  }
};

export const obtenerEmpleadoPorId = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const empleado = await Empleado.findByPk(id);

    if (!empleado) {
      res.status(404).json({ mensaje: 'Empleado no encontrado' });
      return;
    }

    res.json(empleado);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el empleado', error });
  }
};

export const crearPublicacion = async (req: Request, res: Response) => {
  try {
    const { empleado, empleadoId, ...resto } = req.body;

    const idEmpleado = empleadoId || empleado?.id;

    if (!idEmpleado) {
      res.status(400).json({ mensaje: 'Debe enviar empleadoId o empleado con id' });
      return;
    }

    const empleadoExiste = await Empleado.findByPk(idEmpleado);
    if (!empleadoExiste) {
      res.status(404).json({ mensaje: 'Empleado no encontrado' });
      return;
    }

    const datos: PublicacionCreationAttributes = {
      ...resto,
      empleadoId: idEmpleado,
    };

    const publicacion = await Publicacion.create(datos);
    const publicacionCompleta = await Publicacion.findByPk(publicacion.id, {
      include: [{ model: Empleado, as: 'empleado' }],
    });

    res.status(201).json(publicacionCompleta);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al dar de alta la publicacion', error });
  }
};

export const obtenerPublicaciones = async (_req: Request, res: Response) => {
  try {
    const publicaciones = await Publicacion.findAll({
      include: [{ model: Empleado, as: 'empleado' }],
    });
    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener publicaciones', error });
  }
};

export const modificarPublicacion = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const publicacion = await Publicacion.findByPk(id);

    if (!publicacion) {
      res.status(404).json({ mensaje: 'Publicacion no encontrada' });
      return;
    }

    const { empleado, ...resto } = req.body;
    await publicacion.update(resto);

    const publicacionActualizada = await Publicacion.findByPk(id, {
      include: [{ model: Empleado, as: 'empleado' }],
    });

    res.json(publicacionActualizada);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al modificar la publicacion', error });
  }
};

export const eliminarPublicacion = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const publicacion = await Publicacion.findByPk(id);

    if (!publicacion) {
      res.status(404).json({ mensaje: 'Publicacion no encontrada' });
      return;
    }

    await publicacion.destroy();
    res.json({ mensaje: 'Publicacion eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar la publicacion', error });
  }
};

const parseVigente = (valor: unknown): boolean | undefined => {
  if (valor === undefined || valor === null || valor === '') {
    return undefined;
  }

  if (typeof valor === 'boolean') {
    return valor;
  }

  const texto = String(valor).toLowerCase();
  if (texto === 'true') return true;
  if (texto === 'false') return false;

  return undefined;
};

export const buscarPublicaciones = async (req: Request, res: Response) => {
  try {
    const titulo = (req.query.titulo as string) || req.body.titulo;
    const vigente = parseVigente(req.query.vigente ?? req.body.vigente);

    const where: Record<string, unknown> = {};

    if (titulo) {
      where.titulo = { [Op.iLike]: `%${titulo}%` };
    }

    if (vigente !== undefined) {
      where.vigente = vigente;
    }

    const publicaciones = await Publicacion.findAll({
      where,
      include: [{ model: Empleado, as: 'empleado' }],
    });

    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en la busqueda de publicaciones', error });
  }
};
