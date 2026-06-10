import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import TipoRubro from "./TipoRubro.js";

class RubroLocal extends Model {}

RubroLocal.init(
    {
        id_rubro: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_tipo_rubro: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoRubro", key: "id_tipo_rubro" } },
        nombre: { type: DataTypes.STRING(100), allowNull: false, unique: true },
        aplica_articulo_38: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        requiere_domingos_libres: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        descripcion: { type: DataTypes.STRING(255), allowNull: true },
        activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: "RubroLocal", tableName: "RubroLocal", timestamps: false }
);

TipoRubro.hasMany(RubroLocal, { foreignKey: "id_tipo_rubro" });
RubroLocal.belongsTo(TipoRubro, { foreignKey: "id_tipo_rubro" });

export default RubroLocal;