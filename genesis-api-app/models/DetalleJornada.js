import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoJornada from "./TipoJornada.js";

class DetalleJornada extends Model {}

DetalleJornada.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoJornada", key: "id_jornada" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleJornada", tableName: "DetalleJornada", timestamps: false }
);

// Relaciones
DetalleJornada.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(DetalleJornada, { foreignKey: "id_empleado" });

DetalleJornada.belongsTo(TipoJornada, { foreignKey: "id_jornada" });
TipoJornada.hasMany(DetalleJornada, { foreignKey: "id_jornada" });

export default DetalleJornada;