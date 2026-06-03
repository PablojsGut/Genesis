import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import DiaSemana from "./DiaSemana.js";
import ReglaTurno from "./ReglaTurno.js";

class DetalleDia extends Model {}

DetalleDia.init(
  {
    num: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "DiaSemana", key: "num" } },
    id_regla: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "ReglaTurno", key: "id_regla" } },
  },
  { sequelize, modelName: "DetalleDia", tableName: "DetalleDia", timestamps: false }
);

// Relaciones
DetalleDia.belongsTo(DiaSemana, { foreignKey: "num" });
DiaSemana.hasMany(DetalleDia, { foreignKey: "num" });

DetalleDia.belongsTo(ReglaTurno, { foreignKey: "id_regla" });
ReglaTurno.hasMany(DetalleDia, { foreignKey: "id_regla"});

export default DetalleDia;