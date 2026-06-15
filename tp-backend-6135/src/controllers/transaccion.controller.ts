import { Request, Response } from 'express';
import Transaccion from '../models/Transaccion';
import { TransaccionCreationAttributes } from '../types/transaccion.types';

export const crearTransaccion = async (req: Request, res: Response) => {
  try {
    const datos: TransaccionCreationAttributes = req.body;
    const transaccion = await Transaccion.create(datos);
    res.status(201).json(transaccion);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar la transaccion', error });
  }
};

export const obtenerTransacciones = async (_req: Request, res: Response) => {
  try {
    const transacciones = await Transaccion.findAll();
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener transacciones', error });
  }
};

export const obtenerTransaccionesPorEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.params;
    const transacciones = await Transaccion.findAll({
      where: { emailCliente: email },
    });
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener historico del cliente', error });
  }
};

export const obtenerTransaccionesPorIdiomas = async (req: Request, res: Response) => {
  try {
    const { origen, destino } = req.params;
    const transacciones = await Transaccion.findAll({
      where: {
        idiomaOrigen: origen,
        idiomaDestino: destino,
      },
    });
    res.json(transacciones);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar transacciones por idiomas', error });
  }
};
