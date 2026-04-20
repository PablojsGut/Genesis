// models/Cobro.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoPago from "./TipoPago.js";

class Cobro extends Model {}

Cobro.init(
  {
    id_cobro:      { type: DataTypes.INTEGER,      primaryKey: true, autoIncrement: true },
    id_local:      { type: DataTypes.INTEGER,      allowNull: false },
    anio:          { type: DataTypes.SMALLINT,     allowNull: false },
    mes:           { type: DataTypes.TINYINT,      allowNull: false },
    total_cobro:   { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    fecha_vence:   { type: DataTypes.DATEONLY,     allowNull: false },
    fecha_pago:    { type: DataTypes.DATE,         allowNull: true },
    generado_en:   { type: DataTypes.DATE,         allowNull: false, defaultValue: DataTypes.NOW },
    descuento:      { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    subtotal:       { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    iva_porcentaje: { type: DataTypes.DECIMAL(5,2),  allowNull: false, defaultValue: 0 },
    iva_monto:      { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    id_tipo_pago:  { type: DataTypes.TINYINT.UNSIGNED, allowNull: true, references: { model: "TipoPago", key: "id_tipo_pago" } },
  },
  { sequelize, modelName: "Cobro", tableName: "Cobro", timestamps: false }
);

Cobro.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Cobro,   { foreignKey: "id_local" });

Cobro.belongsTo(TipoPago, { foreignKey: "id_tipo_pago" });
TipoPago.hasMany(Cobro,   { foreignKey: "id_tipo_pago" });

export default Cobro;