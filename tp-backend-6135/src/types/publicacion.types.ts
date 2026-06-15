import { EmpleadoAttributes } from './empleado.types';

export interface PublicacionAttributes {
  id?: number;
  titulo: string;
  contenido: string;
  imagenAsociada: string;
  fechaPublicacion: string;
  vigente: boolean;
  empleadoId: number;
  empleado?: EmpleadoAttributes;
}

export interface PublicacionCreationAttributes {
  titulo: string;
  contenido: string;
  imagenAsociada: string;
  fechaPublicacion: string;
  vigente: boolean;
  empleadoId: number;
}

export interface PublicacionBusquedaParams {
  titulo?: string;
  vigente?: boolean;
}
