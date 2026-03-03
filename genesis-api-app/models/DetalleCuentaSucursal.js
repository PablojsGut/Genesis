// models/DetalleCuentaSucursal.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";
import Sucursal from "./Sucursal.js";

class DetalleCuentaSucursal extends Model {}

DetalleCuentaSucursal.init(
  {
    id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Cuenta", key: "id_cuenta" } },
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Sucursal", key: "id_sucursal" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleCuentaSucursal", tableName: "DetalleCuentaSucursal", timestamps: false }
);

// Relaciones
DetalleCuentaSucursal.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(DetalleCuentaSucursal, { foreignKey: "id_cuenta" });

DetalleCuentaSucursal.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(DetalleCuentaSucursal, { foreignKey: "id_sucursal" });

export default DetalleCuentaSucursal;