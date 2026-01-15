import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Uniforme from "./Uniforme.js";

class EntregaUniforme extends Model {}

EntregaUniforme.init(
  {
    id_uniforme: { type: DataTypes.INTEGER, primaryKey: true },
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true },
    fecha_entrega: { type: DataTypes.DATEONLY, primaryKey: true },
    cant: { type: DataTypes.TINYINT, allowNull: false },
  },
  { sequelize, modelName: "EntregaUniforme", tableName: "EntregaUniforme", timestamps: false }
);

// Relaciones
EntregaUniforme.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(EntregaUniforme, { foreignKey: "id_empleado" });

EntregaUniforme.belongsTo(Uniforme, { foreignKey: "id_uniforme" });
Uniforme.hasMany(EntregaUniforme, { foreignKey: "id_uniforme" });

export default EntregaUniforme;
