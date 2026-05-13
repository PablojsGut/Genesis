import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Local extends Model {}

Local.init(
    {
        id_local: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        rut: { type: DataTypes.STRING(15), allowNull: false },
        nombre_local: { type: DataTypes.STRING(30), allowNull: false },
        mail: { type: DataTypes.STRING(100), allowNull: true },
        suspendido:   { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    { sequelize, modelName: "Local", tableName: "Local", timestamps: false }
);

export default Local;