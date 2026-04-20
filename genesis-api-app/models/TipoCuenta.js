import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoCuenta extends Model {}

TipoCuenta.init(
    {
        id_tipo_cuenta: { type: DataTypes.TINYINT.UNSIGNED, primaryKey: true, autoIncrement: true },
        tipo_cuenta: { type: DataTypes.STRING(15), allowNull: false },
        precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    { sequelize, modelName: "TipoCuenta", tableName: "TipoCuenta", timestamps: false }
);

export default TipoCuenta;