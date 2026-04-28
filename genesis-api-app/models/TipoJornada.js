import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoJornada extends Model {}

TipoJornada.init(
  {
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    jornada: { type: DataTypes.STRING(25), allowNull: false },
    cant_horas: { type: DataTypes.TIME, allowNull: true },
    fecha_aplicarse: { type: DataTypes.DATE, allowNull: true },
    fecha_termino: { type: DataTypes.DATEONLY, allowNull: true },
  },
  { sequelize, modelName: "TipoJornada", tableName: "TipoJornada", timestamps: false }
);

export default TipoJornada;
