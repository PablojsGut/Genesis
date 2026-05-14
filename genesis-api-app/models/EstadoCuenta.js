import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

class EstadoCuenta extends Model {}

EstadoCuenta.init(
  {
    id_estado_cuenta: { type: DataTypes.TINYINT(4), primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(15), allowNull: false, unique: true },
  },
  { sequelize, modelName: 'EstadoCuenta', tableName: 'EstadoCuenta', timestamps: false }
);

export default EstadoCuenta;