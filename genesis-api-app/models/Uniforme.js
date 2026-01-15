import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import TipoUniforme from "./TipoUniforme.js";

class Uniforme extends Model {}

Uniforme.init(
  {
    id_uniforme: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    talla: { type: DataTypes.STRING(30), allowNull: true },
    color: { type: DataTypes.STRING(15), allowNull: false },
    id_tipo_uniforme: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoUniforme", key: "id_tipo_uniforme" } },
    sexo: { type: DataTypes.ENUM("M", "H", "UNISEX"), allowNull: false },
  },
  { sequelize, modelName: "Uniforme", tableName: "Uniforme", timestamps: false }
);

// Relaciones
Uniforme.belongsTo(TipoUniforme, { foreignKey: "id_tipo_uniforme" });
TipoUniforme.hasMany(Uniforme, { foreignKey: "id_tipo_uniforme" });

export default Uniforme;
