import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Sucursal from "./Sucursal.js";
import TipoTurno from "./TipoTurno.js";

class ReglaTurno extends Model {}

ReglaTurno.init(
    {
        id_regla: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_tipo_turno: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoTurno", key: "id_tipo_turno" } },
        dia_semana: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
        hora_entrada: { type: DataTypes.TIME, allowNull: false },
        hora_salida: { type: DataTypes.TIME, allowNull: false },
        nombre: { type: DataTypes.STRING(20), allowNull: false },
        id_sucursal: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Sucursal", key: "id_sucursal" } },
    },
    { sequelize, modelName: "ReglaTurno", tableName: "ReglaTurno", timestamps: false }
);

ReglaTurno.belongsTo(TipoTurno, { foreignKey: "id_tipo_turno" });
TipoTurno.hasMany(ReglaTurno, { foreignKey: "id_tipo_turno" });

ReglaTurno.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(ReglaTurno, { foreignKey: "id_sucursal" });

export default ReglaTurno;