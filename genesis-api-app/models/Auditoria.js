import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
class CodigoCuenta extends Model {}

CodigoCuenta.init(
  {
    ID: { type: DataTypes.BIGINT(20), primaryKey: true, autoIncrement: true },
    tabla: { type: DataTypes.STRING(100), allowNull: false},
    accion: { type: DataTypes.ENUM('INSERT', 'UPDATE', 'DELETE'), allowNull: false },
    registro_id: { type: DataTypes.VARCHAR(255), allowNull: false },
    id_cuenta: { type: DataTypes.INTEGER, allowNull: true, references: { model: "Cuenta", key: "id_cuenta" } },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    datos_anteriores: { type: DataTypes.JSON, allowNull: true },
    datos_nuevos: { type: DataTypes.JSON, allowNull: true },
  },
  { sequelize, modelName: 'CodigoCuenta', tableName: 'CodigoCuenta', timestamps: false }
);

CodigoCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(CodigoCuenta, { foreignKey: "id_cuenta" });

export default CodigoCuenta;