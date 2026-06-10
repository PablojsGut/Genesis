import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";

class LicenciaMedica extends Model {}

LicenciaMedica.init(
    {
        id_licencia: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_empleado: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Empleado", key: "id_empleado" } },
        fecha_inicio: { type: DataTypes.DATE, allowNull: false },
        fecha_fin: { type: DataTypes.DATE, allowNull: false },
        dias: { type: DataTypes.INTEGER, allowNull: false },
        estado: { type: DataTypes.ENUM('PENDIENTE', 'APROBADA', 'RECHAZADA'), allowNull: false, defaultValue: "APROBADA" },
        observacion: { type: DataTypes.STRING(255), allowNull: true },
    },
    { sequelize, modelName: "LicenciaMedica", tableName: "LicenciaMedica", timestamps: false }
);

Empleado.hasMany(LicenciaMedica, { foreignKey: "id_empleado" });
LicenciaMedica.belongsTo(Empleado, { foreignKey: "id_empleado" });

export default LicenciaMedica;