import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import Local from './Local.js';
class AuditoriaLocal extends Model {}

AuditoriaLocal.init(
  {
    id_auditoria_local: { type: DataTypes.BIGINT(20), primaryKey: true, autoIncrement: true },
    tabla: { type: DataTypes.STRING(100), allowNull: false},
    accion: { type: DataTypes.ENUM('INSERT', 'UPDATE', 'DELETE'), allowNull: false },
    registro_id: { type: DataTypes.VARCHAR(255), allowNull: false },
    id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    datos_anteriores: { type: DataTypes.JSON, allowNull: true },
    datos_nuevos: { type: DataTypes.JSON, allowNull: true },
  },
  { sequelize, modelName: 'AuditoriaLocal', tableName: 'AuditoriaLocal', timestamps: false }
);

AuditoriaLocal.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(AuditoriaLocal, { foreignKey: "id_local" });

export default AuditoriaLocal;