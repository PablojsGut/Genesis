import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoDisponibilidad extends Model {}

TipoDisponibilidad.init(
  {
    id_tipo_disponibilidad: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tipo_disponibilidad: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  },
  { sequelize, modelName: "TipoDisponibilidad", tableName: "TipoDisponibilidad", timestamps: false }
);

export default TipoDisponibilidad;
