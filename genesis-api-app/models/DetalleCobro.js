// models/DetalleCobro.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Cobro  from "./Cobro.js";
import Cuenta from "./Cuenta.js";

class DetalleCobro extends Model {}

DetalleCobro.init(
  {
    id_cobro:   { type: DataTypes.INTEGER,       primaryKey: true },
    id_cuenta:  { type: DataTypes.INTEGER,       primaryKey: true },
    tipo_cuenta:{ type: DataTypes.STRING(15),    allowNull: false },
    precio:     { type: DataTypes.DECIMAL(10,2), allowNull: false },
  },
  { sequelize, modelName: "DetalleCobro", tableName: "DetalleCobro", timestamps: false }
);

DetalleCobro.belongsTo(Cobro,  { foreignKey: "id_cobro" });
Cobro.hasMany(DetalleCobro,    { foreignKey: "id_cobro" });

DetalleCobro.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(DetalleCobro,   { foreignKey: "id_cuenta" });

export default DetalleCobro;