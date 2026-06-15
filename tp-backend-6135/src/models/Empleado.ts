import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import {
  EmpleadoAttributes,
  EmpleadoCreationAttributes,
} from '../types/empleado.types';

class Empleado
  extends Model<EmpleadoAttributes, EmpleadoCreationAttributes>
  implements EmpleadoAttributes
{
  public id!: number;
  public nombre!: string;
  public apellido!: string;
  public dni!: string;
  public email!: string;
}

Empleado.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dni: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    tableName: 'empleados',
    timestamps: true,
  }
);

export default Empleado;
