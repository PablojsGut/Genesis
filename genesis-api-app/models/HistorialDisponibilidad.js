import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoDisponibilidad from "./TipoDisponibilidad.js";

class HistorialDisponibilidad extends Model {}

HistorialDisponibilidad.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_tipo_disponibilidad: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoDisponibilidad", key: "id_tipo_disponibilidad" } },
    registro: { type: DataTypes.DATEONLY, primaryKey: true },
    fecha_inicio: { type: DataTypes.DATEONLY, allowNull: true },
    fecha_termino: { type: DataTypes.DATEONLY, allowNull: true },
  },
  { sequelize, modelName: "HistorialDisponibilidad", tableName: "HistorialDisponibilidad", timestamps: false }
);

// Relaciones
HistorialDisponibilidad.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(HistorialDisponibilidad, { foreignKey: "id_empleado" });

HistorialDisponibilidad.belongsTo(TipoDisponibilidad, { foreignKey: "id_tipo_disponibilidad" });
TipoDisponibilidad.hasMany(HistorialDisponibilidad, { foreignKey: "id_tipo_disponibilidad" });

export default HistorialDisponibilidad;
