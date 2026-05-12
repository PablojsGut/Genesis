// src/models/RegistroHuellero.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import NombreHuellero from "./NombreHuellero.js";

class RegistroHuellero extends Model {}

RegistroHuellero.init(
  {
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    id_nombre_huellero: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "NombreHuellero", key: "id_nombre_huellero" } },
    id_registro: { type: DataTypes.INTEGER, primaryKey: true },
    hora: { type: DataTypes.TIME, allowNull: false },
    retraso: { type: DataTypes.TIME, allowNull: false },
    tipo: { type: DataTypes.ENUM("ENTRADA", "SALIDA", "SIN_HORARIO"), allowNull: false },
  },
  { sequelize, modelName: "RegistroHuellero", tableName: "RegistroHuellero", timestamps: false }
);

// Relaciones
RegistroHuellero.belongsTo(NombreHuellero, { foreignKey: "id_nombre_huellero" });
NombreHuellero.hasMany(RegistroHuellero, { foreignKey: "id_nombre_huellero" });

export default RegistroHuellero;