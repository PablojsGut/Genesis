// models/DetalleFuncion.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Funcion from "./Funcion.js";

class DetalleFuncion extends Model {}

DetalleFuncion.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_funcion: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Funcion", key: "id_funcion" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleFuncion", tableName: "DetalleFuncion", timestamps: false }
);

// Relaciones
DetalleFuncion.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(DetalleFuncion, { foreignKey: "id_empleado" });

DetalleFuncion.belongsTo(Funcion, { foreignKey: "id_funcion" });
Funcion.hasMany(DetalleFuncion, { foreignKey: "id_funcion" });

export default DetalleFuncion;