import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoPermiso from "./TipoPermiso.js";

class Permiso extends Model {}

Permiso.init(
    {
        id_permiso: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_empleado: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Empleado", key: "id_empleado" } },
        id_tipo_permiso: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoPermiso", key: "id_tipo_permiso" } },
        fecha_inicio: { type: DataTypes.DATE, allowNull: false },
        fecha_fin: { type: DataTypes.DATE, allowNull: false },
        estado: { type: DataTypes.ENUM('PENDIENTE', 'APROBADA', 'RECHAZADA'), allowNull: false, defaultValue: "APROBADA" },
        observacion: { type: DataTypes.STRING(255), allowNull: true },
    },
    { sequelize, modelName: "Permiso", tableName: "Permiso", timestamps: false }
);

Empleado.hasMany(Permiso, { foreignKey: "id_empleado" });
Permiso.belongsTo(Empleado, { foreignKey: "id_empleado" });

TipoPermiso.hasMany(Permiso, { foreignKey: "id_tipo_permiso" });
Permiso.belongsTo(TipoPermiso, { foreignKey: "id_tipo_permiso" });

export default Permiso;