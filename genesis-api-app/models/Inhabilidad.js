import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoInhabilidad from "./TipoInhabilidad.js";

class Inhabilidad extends Model {}

Inhabilidad.init(
    {
        id_inhabilidad: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_empleado: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Empleado", key: "id_empleado" } },
        id_tipo_inhabilidad: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoInhabilidad", key: "id_tipo_inhabilidad" } },
        fecha_inicio: { type: DataTypes.DATE, allowNull: false },
        fecha_fin: { type: DataTypes.DATE, allowNull: false },
        estado: { type: DataTypes.ENUM('ACTIVA', 'FINALIZADA'), allowNull: false, defaultValue: "ACTIVA" },
        observacion: { type: DataTypes.STRING(255), allowNull: true },
    },
    { sequelize, modelName: "Inhabilidad", tableName: "Inhabilidad", timestamps: false }
);

Empleado.hasMany(Inhabilidad, { foreignKey: "id_empleado" });
Inhabilidad.belongsTo(Empleado, { foreignKey: "id_empleado" });

TipoInhabilidad.hasMany(Inhabilidad, { foreignKey: "id_tipo_inhabilidad" });
Inhabilidad.belongsTo(TipoInhabilidad, { foreignKey: "id_tipo_inhabilidad" });

export default Inhabilidad;