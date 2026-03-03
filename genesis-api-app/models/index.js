import Cuenta from "./Cuenta.js";
import Sucursal from "./Sucursal.js";
import DetalleCuentaSucursal from "./DetalleCuentaSucursal.js";

// 🔥 MANY TO MANY REAL
Cuenta.belongsToMany(Sucursal, {
  through: DetalleCuentaSucursal,
  foreignKey: "id_cuenta",
  otherKey: "id_sucursal"
});

Sucursal.belongsToMany(Cuenta, {
  through: DetalleCuentaSucursal,
  foreignKey: "id_sucursal",
  otherKey: "id_cuenta"
});

export {
  Cuenta,
  Sucursal,
  DetalleCuentaSucursal
};