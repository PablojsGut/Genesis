import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Color extends Model {}

Color.init(
  {
    id_color: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    codigo_css: { type: DataTypes.STRING(7), allowNull: false, unique: true },
  },
  { sequelize, modelName: "Color", tableName: "Color", timestamps: false }
);

export default Color;
