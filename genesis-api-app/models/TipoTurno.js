import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";

class TipoTurno extends Model {}

TipoTurno.init(
    {
        id_tipo_turno: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        tipo_turno: { type: DataTypes.STRING(15), allowNull: false },
        id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
    },
    { sequelize, modelName: "TipoTurno", tableName: "TipoTurno", timestamps: false }
);

TipoTurno.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(TipoTurno, { foreignKey: "id_local" });

export default TipoTurno;