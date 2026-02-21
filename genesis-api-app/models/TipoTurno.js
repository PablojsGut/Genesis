import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoTurno extends Model {}

TipoTurno.init(
    {
        id_tipo_turno: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        tipo_turno: { type: DataTypes.STRING(15), allowNull: false },
    },
    { sequelize, modelName: "TipoTurno", tableName: "TipoTurno", timestamps: false }
);

export default TipoTurno;