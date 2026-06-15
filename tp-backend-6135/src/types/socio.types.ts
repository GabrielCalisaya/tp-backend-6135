export interface SocioAttributes {
  id?: number;
  nombre: string;
  apellido: string;
  foto: string;
  dni: string;
  numeroSocio: number;
  activo: boolean;
}

export interface SocioCreationAttributes {
  nombre: string;
  apellido: string;
  foto: string;
  dni: string;
  numeroSocio: number;
  activo: boolean;
}
