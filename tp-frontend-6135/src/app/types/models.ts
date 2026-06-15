export interface Socio {
  id?: number;
  nombre: string;
  apellido: string;
  foto: string;
  dni: string;
  numeroSocio: number;
  activo: boolean;
}

export interface Transaccion {
  id?: number;
  idiomaOrigen: string;
  textoOrigen: string;
  idiomaDestino: string;
  textoDestino: string;
  emailCliente: string;
}

export interface Empleado {
  id?: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
}

export interface Publicacion {
  id?: number;
  titulo: string;
  contenido: string;
  imagenAsociada: string;
  fechaPublicacion: string;
  vigente: boolean;
  empleadoId?: number;
  empleado?: Empleado;
}
