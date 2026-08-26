// models/Empleado.js
import dayjs from 'dayjs';
import { formatearTelefonoChile, formatRut } from "../config/normalizer.js";
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Sucursal from "./Sucursal.js";
import Direccion from "./Direccion.js";

class Empleado extends Model {}

Empleado.init(
    {
        id_empleado: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        rut: {
            type: DataTypes.STRING(10),
            allowNull: true,
            get() {
                const raw = this.getDataValue("rut");
                return raw ? formatRut(raw) : null;
            },
        },
        nombre:     { type: DataTypes.STRING(15), allowNull: false },
        ap_paterno: { type: DataTypes.STRING(15), allowNull: false },
        ap_materno: { type: DataTypes.STRING(15), allowNull: true },
        apodo:      { type: DataTypes.STRING(15), allowNull: true },
        nacimiento: {
            type: DataTypes.DATE,
            allowNull: true,
            get() {
                const raw = this.getDataValue("nacimiento");
                return raw ? dayjs(raw).format("DD/MM/YYYY") : null;
            },
        },
        fono: {
            type: DataTypes.CHAR(9),
            allowNull: true,
            get() {
                const raw = this.getDataValue("fono");
                return raw ? formatearTelefonoChile(raw) : null;
            },
        },
        mail:         { type: DataTypes.STRING(50), allowNull: true },
        id_sucursal:  { type: DataTypes.INTEGER,   allowNull: false, references: { model: "Sucursal",  key: "id_sucursal"  } },
        id_direccion: { type: DataTypes.INTEGER,   allowNull: true,  references: { model: "Direccion", key: "id_direccion" } },
        cotizacion:   { type: DataTypes.BOOLEAN,   allowNull: false, defaultValue: true },
        estado:       { type: DataTypes.ENUM("ACTIVO", "INACTIVO", "DESPEDIDO"), allowNull: false, defaultValue: "ACTIVO" },
    },
    { sequelize, modelName: "Empleado", tableName: "Empleado", timestamps: false }
);

// Relaciones
Empleado.belongsTo(Sucursal,  { foreignKey: "id_sucursal"  });
Sucursal.hasMany(Empleado,    { foreignKey: "id_sucursal"  });

Empleado.belongsTo(Direccion, { foreignKey: "id_direccion" });
Direccion.hasMany(Empleado,   { foreignKey: "id_direccion" });

export default Empleado;