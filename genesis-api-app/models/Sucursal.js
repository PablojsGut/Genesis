import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Direccion from "./Direccion.js";
import Color from "./Color.js";

class Sucursal extends Model {}

Sucursal.init(
  {
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    id_direccion: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Direccion", key: "id_direccion" } },
    id_color: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Color", key: "id_color" } },
  },
  { sequelize, modelName: "Sucursal", tableName: "Sucursal", timestamps: false }
);

// Relaciones
Sucursal.belongsTo(Direccion, { foreignKey: "id_direccion" });
Direccion.hasMany(Sucursal, { foreignKey: "id_direccion" });

Sucursal.belongsTo(Color, { foreignKey: "id_color" });
Color.hasMany(Sucursal, { foreignKey: "id_color" });

export default Sucursal;
