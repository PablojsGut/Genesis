import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoInhabilidad extends Model {}

TipoInhabilidad.init(
    {
        id_tipo_inhabilidad: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nombre: { type: DataTypes.STRING(100), allowNull: false },
        descripcion: { type: DataTypes.STRING(255), allowNull: true },
        activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: "TipoInhabilidad", tableName: "TipoInhabilidad", timestamps: false }
);

export default TipoInhabilidad;