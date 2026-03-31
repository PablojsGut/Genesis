import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Sucursal from "./Sucursal.js";
import TipoTurno from "./TipoTurno.js";
import Funcion from "./Funcion.js";

class Horario extends Model {}

Horario.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Sucursal", key: "id_sucursal" } },
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    n_personal: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
    hora_entrada: { type: DataTypes.TIME, allowNull: false },
    hora_salida: { type: DataTypes.TIME, allowNull: false },
    total_hora: { type: DataTypes.TIME, allowNull: false },
    id_tipo_turno: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoTurno", key: "id_tipo_turno" } },
    id_funcion: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Funcion", key: "id_funcion" } },
  },
  { sequelize, modelName: "Horario", tableName: "Horario", timestamps: false }
);

// Relaciones
Horario.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(Horario, { foreignKey: "id_empleado" });

Horario.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(Horario, { foreignKey: "id_sucursal" });

Horario.belongsTo(TipoTurno, { foreignKey: "id_tipo_turno" });
TipoTurno.hasMany(Horario, { foreignKey: "id_tipo_turno" });

Horario.belongsTo(Funcion, { foreignKey: "id_funcion" });
Funcion.hasMany(Horario, { foreignKey: "id_funcion" });

export default Horario;
