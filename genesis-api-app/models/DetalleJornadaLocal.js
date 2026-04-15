import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoJornada from "./TipoJornada.js";

class DetalleJornadaLocal extends Model {}

DetalleJornadaLocal.init(
  {
    id_local: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Local", key: "id_local" } },
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoJornada", key: "id_jornada" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleJornadaLocal", tableName: "DetalleJornadaLocal", timestamps: false }
);

// Relaciones
DetalleJornadaLocal.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(DetalleJornadaLocal, { foreignKey: "id_local" });

DetalleJornadaLocal.belongsTo(TipoJornada, { foreignKey: "id_jornada" });
TipoJornada.hasMany(DetalleJornadaLocal, { foreignKey: "id_jornada" });

export default DetalleJornadaLocal;