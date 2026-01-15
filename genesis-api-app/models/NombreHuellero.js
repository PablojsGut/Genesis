import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Sucursal from "./Sucursal.js";

class NombreHuellero extends Model {}

NombreHuellero.init(
  {
    id_nombre_huellero: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_empleado: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Empleado", key: "id_empleado" } },
    id_sucursal: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Sucursal", key: "id_sucursal" } },
    nombre_empleado: { type: DataTypes.STRING(20), allowNull: false },
    num: { type: DataTypes.INTEGER, allowNull: true },
  },
  { sequelize, modelName: "NombreHuellero", tableName: "NombreHuellero", timestamps: false }
);

// Relaciones
NombreHuellero.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(NombreHuellero, { foreignKey: "id_empleado" });

NombreHuellero.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(NombreHuellero, { foreignKey: "id_sucursal" });

export default NombreHuellero;
