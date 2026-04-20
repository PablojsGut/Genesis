import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoPago extends Model {}

TipoPago.init(
    {
        id_tipo_pago: { type: DataTypes.TINYINT.UNSIGNED, primaryKey: true, autoIncrement: true },
        tipo_pago: { type: DataTypes.STRING(30), allowNull: false },
    },
    { sequelize, modelName: "TipoPago", tableName: "TipoPago", timestamps: false }
);

export default TipoPago;