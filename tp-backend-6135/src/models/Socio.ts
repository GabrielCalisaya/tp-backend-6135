import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import {
  SocioAttributes,
  SocioCreationAttributes,
} from '../types/socio.types';

class Socio
  extends Model<SocioAttributes, SocioCreationAttributes>
  implements SocioAttributes
{
  public id!: number;
  public nombre!: string;
  public apellido!: string;
  public foto!: string;
  public dni!: string;
  public numeroSocio!: number;
  public activo!: boolean;
}

Socio.init(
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
    foto: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dni: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    numeroSocio: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'socios',
    timestamps: true,
  }
);

export default Socio;
