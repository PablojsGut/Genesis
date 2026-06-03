import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class DiaSemana extends Model {}

DiaSemana.init(
  {
    num: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    dia: { type: DataTypes.ENUM("LUNES", "MARTES", "MIÉRCOLES", "JUEVES", "VIERNES", "SABADO", "DOMINGO"), allowNull: false, unique: true },
    abreviatura: { type: DataTypes.ENUM("LUN", "MAR", "MIE", "JUE", "VIE", "SAB", "DOM"), allowNull: false, unique: true },
  },
  { sequelize, modelName: "DiaSemana", tableName: "DiaSemana", timestamps: false }
);

export default DiaSemana;