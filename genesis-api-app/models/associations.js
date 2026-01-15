import Empleado from "./Empleado.js";
import Direccion from "./Direccion.js";
import Sucursal from "./Sucursal.js";

Empleado.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(Empleado, { foreignKey: "id_sucursal" });

Empleado.belongsTo(Direccion, { foreignKey: "id_direccion" });
Direccion.hasMany(Empleado, { foreignKey: "id_direccion" });
