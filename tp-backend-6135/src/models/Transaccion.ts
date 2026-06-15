import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import {
  TransaccionAttributes,
  TransaccionCreationAttributes,
} from '../types/transaccion.types';

class Transaccion
  extends Model<TransaccionAttributes, TransaccionCreationAttributes>
  implements TransaccionAttributes
{
  public id!: number;
  public idiomaOrigen!: string;
  public textoOrigen!: string;
  public idiomaDestino!: string;
  public textoDestino!: string;
  public emailCliente!: string;
}

Transaccion.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idiomaOrigen: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    textoOrigen: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    idiomaDestino: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    textoDestino: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    emailCliente: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'transacciones',
    timestamps: true,
  }
);

export default Transaccion;
