import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import RubroLocal from "./RubroLocal.js";

class Local extends Model {}

Local.init(
    {
        id_local: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        rut: { type: DataTypes.STRING(15), allowNull: false },
        nombre_local: { type: DataTypes.STRING(30), allowNull: false },
        mail: { type: DataTypes.STRING(100), allowNull: true },
        suspendido:   { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        id_rubro: { type: DataTypes.INTEGER, allowNull: false, references: { model: "RubroLocal", key: "id_rubro" } },
    },
    { sequelize, modelName: "Local", tableName: "Local", timestamps: false }
);

RubroLocal.hasMany(Local, { foreignKey: "id_rubro" });
Local.belongsTo(RubroLocal, { foreignKey: "id_rubro" });

export default Local;