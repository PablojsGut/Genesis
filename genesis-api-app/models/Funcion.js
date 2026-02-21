import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Color from "./Color.js";
import Local from "./Local.js";

class Funcion extends Model {}

Funcion.init(
  {
    id_funcion: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(30), allowNull: false, unique: true },
    id_color: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Color", key: "id_color" } },
    id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
  },
  { sequelize, modelName: "Funcion", tableName: "Funcion", timestamps: false }
);

// Relación
Funcion.belongsTo(Color, { foreignKey: "id_color" });
Color.hasMany(Funcion, { foreignKey: "id_color" });

Funcion.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Funcion, { foreignKey: "id_local" });

export default Funcion;
