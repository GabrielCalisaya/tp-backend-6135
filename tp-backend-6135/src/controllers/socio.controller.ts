import { Request, Response } from 'express';
import Socio from '../models/Socio';
import { SocioCreationAttributes } from '../types/socio.types';

export const crearSocio = async (req: Request, res: Response) => {
  try {
    const datos: SocioCreationAttributes = req.body;
    const socio = await Socio.create(datos);
    res.status(201).json(socio);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al dar de alta el socio', error });
  }
};

export const obtenerSocios = async (_req: Request, res: Response) => {
  try {
    const socios = await Socio.findAll();
    res.json(socios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los socios', error });
  }
};

export const obtenerSociosActivos = async (_req: Request, res: Response) => {
  try {
    const socios = await Socio.findAll({ where: { activo: true } });
    res.json(socios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener socios activos', error });
  }
};

export const modificarSocio = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const socio = await Socio.findByPk(id);

    if (!socio) {
      res.status(404).json({ mensaje: 'Socio no encontrado' });
      return;
    }

    await socio.update(req.body);
    res.json(socio);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al modificar el socio', error });
  }
};

export const eliminarSocio = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const socio = await Socio.findByPk(id);

    if (!socio) {
      res.status(404).json({ mensaje: 'Socio no encontrado' });
      return;
    }

    await socio.destroy();
    res.json({ mensaje: 'Socio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el socio', error });
  }
};
