import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";
import EstadoCuenta from "./EstadoCuenta.js";

class DetalleCuenta extends Model {}

DetalleCuenta.init(
  {
    id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Cuenta", key: "id_cuenta" } },
    id_estado: { type: DataTypes.TINYINT(4), primaryKey: true, references: { model: "EstadoCuenta", key: "id_estado_cuenta" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleCuenta", tableName: "DetalleCuenta", timestamps: false }
);

// Relaciones
Cuenta.hasMany(DetalleCuenta, { foreignKey: "id_cuenta", as: "detalles" });
DetalleCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });

DetalleCuenta.belongsTo(EstadoCuenta, { foreignKey: "id_estado" });
EstadoCuenta.hasMany(DetalleCuenta, { foreignKey: "id_estado" });

export default DetalleCuenta;