import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoCuenta from "./TipoCuenta.js";

class Cuenta extends Model {}

Cuenta.init(
    {
        id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nombre: { type: DataTypes.STRING(15), allowNull: false },
        apellido: { type: DataTypes.STRING(15), allowNull: false },
        mail: { type: DataTypes.STRING(100), allowNull: false },
        psw: { type: DataTypes.STRING(225), allowNull: false },
        id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
        id_tipo_cuenta: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, references: { model: "TipoCuenta", key: "id_tipo_cuenta" } },
        activada: { type: DataTypes.BOOLEAN, allowNull: false },
        intentos_fallidos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        bloqueada: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        fecha_bloqueo: { type: DataTypes.DATE, allowNull: true },
    },
    { sequelize, modelName: "Cuenta", tableName: "Cuenta", timestamps: false }
);

Cuenta.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Cuenta, { foreignKey: "id_local" });

Cuenta.belongsTo(TipoCuenta, { foreignKey: "id_tipo_cuenta",
  as: "rol" });
TipoCuenta.hasMany(Cuenta, { foreignKey: "id_tipo_cuenta" });

export default Cuenta;