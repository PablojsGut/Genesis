// models/Direccion.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Direccion extends Model {}

Direccion.init(
  {
    id_direccion: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    calle: { type: DataTypes.STRING(100), allowNull: false },
    num: { type: DataTypes.STRING(10), allowNull: false },
    dpto: { type: DataTypes.STRING(10), allowNull: true },
    id_comuna: { type: DataTypes.STRING(10), allowNull: false },
  },
  { sequelize, modelName: "Direccion", tableName: "Direccion", timestamps: false }
);

export default Direccion;
