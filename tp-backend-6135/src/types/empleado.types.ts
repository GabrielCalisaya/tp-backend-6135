export interface EmpleadoAttributes {
  id?: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
}

export interface EmpleadoCreationAttributes {
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
}
