import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoUniforme extends Model {}

TipoUniforme.init(
  {
    id_tipo_uniforme: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tipo_uniforme: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  },
  { sequelize, modelName: "TipoUniforme", tableName: "TipoUniforme", timestamps: false }
);

export default TipoUniforme;
