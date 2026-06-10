import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoRubro extends Model {}

TipoRubro.init(
    {
        id_tipo_rubro: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nombre: { type: DataTypes.STRING(100), allowNull: false, unique: true },
        descripcion: { type: DataTypes.STRING(255), allowNull: true },
        activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: "TipoRubro", tableName: "TipoRubro", timestamps: false }
);

export default TipoRubro;