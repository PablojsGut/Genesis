// models/Direccion.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Direccion extends Model {}

Direccion.init(
  {
    id_direccion: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    calle: { type: DataTypes.STRING(100), allowNull: true },
    num: { type: DataTypes.STRING(10), allowNull: true },
    dpto: { type: DataTypes.STRING(10), allowNull: true },
    id_comuna: { type: DataTypes.STRING(10), allowNull: true },
    direccion: { type: DataTypes.STRING(255), allowNull: true },
    link_maps: { type: DataTypes.STRING(255), allowNull: true },
  },
  { sequelize, modelName: "Direccion", tableName: "Direccion", timestamps: false }
);

export default Direccion;
