import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";

class HorasLibro extends Model {}

HorasLibro.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    hora_entrada: { type: DataTypes.TIME, allowNull: false },
    hora_salida: { type: DataTypes.TIME, allowNull: false },
    total_hora: { type: DataTypes.TIME, allowNull: false },
  },
  { sequelize, modelName: "HorasLibro", tableName: "HorasLibro", timestamps: false }
);

// Relaciones
HorasLibro.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(HorasLibro, { foreignKey: "id_empleado" });

export default HorasLibro;
