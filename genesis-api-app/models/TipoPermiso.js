import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoPermiso extends Model {}

TipoPermiso.init(
    {
        id_tipo_permiso: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nombre: { type: DataTypes.STRING(100), allowNull: false },
        remunerado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
        descripcion: { type: DataTypes.STRING(255), allowNull: true },
        activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: "TipoPermiso", tableName: "TipoPermiso", timestamps: false }
);

export default TipoPermiso;