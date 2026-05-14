import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

class CodigoCuenta extends Model {}

CodigoCuenta.init(
  {
    id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Cuenta", key: "id_cuenta" } },
    codigo_bash: { type: DataTypes.STRING(255), allowNull: false },
    generado_en: { type: DataTypes.DATE, allowNull: true },
    expira_en: { type: DataTypes.DATE, allowNull: true },
    intentos_fallidos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    usado_en: { type: DataTypes.DATE, allowNull: true },
  },
  { sequelize, modelName: 'CodigoCuenta', tableName: 'CodigoCuenta', timestamps: false }
);

CodigoCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(CodigoCuenta, { foreignKey: "id_cuenta" });

export default CodigoCuenta;