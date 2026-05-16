// models/AuditoriaCuenta.js
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";

class AuditoriaCuenta extends Model {}

AuditoriaCuenta.init(
  {
    id_auditoria_cuenta: { type: DataTypes.BIGINT(20), primaryKey: true, autoIncrement: true },
    tabla: { type: DataTypes.STRING(100), allowNull: false },
    accion: {
      type: DataTypes.ENUM("INSERT", "UPDATE", "DELETE", "LOGIN_OK", "LOGIN_FAIL", "LOGIN_REQUEST"),
      allowNull: false,
    },
    registro_id: { type: DataTypes.STRING(255), allowNull: false }, // 👈 era VARCHAR (bug)
    id_cuenta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Cuenta", key: "id_cuenta" },
    },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    datos_anteriores: { type: DataTypes.JSON, allowNull: true },
    datos_nuevos: { type: DataTypes.JSON, allowNull: true },
  },
  { sequelize, modelName: "AuditoriaCuenta", tableName: "AuditoriaCuenta", timestamps: false }
);

AuditoriaCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(AuditoriaCuenta, { foreignKey: "id_cuenta" });

export default AuditoriaCuenta;