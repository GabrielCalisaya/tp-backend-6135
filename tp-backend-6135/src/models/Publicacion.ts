import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import {
  PublicacionAttributes,
  PublicacionCreationAttributes,
} from '../types/publicacion.types';

class Publicacion
  extends Model<PublicacionAttributes, PublicacionCreationAttributes>
  implements PublicacionAttributes
{
  public id!: number;
  public titulo!: string;
  public contenido!: string;
  public imagenAsociada!: string;
  public fechaPublicacion!: string;
  public vigente!: boolean;
  public empleadoId!: number;
}

Publicacion.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contenido: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    imagenAsociada: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    fechaPublicacion: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    vigente: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    empleadoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'empleados',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'publicaciones',
    timestamps: true,
  }
);

export default Publicacion;
