import CuentaService from "../services/cuenta.service.js";
import jwt from "jsonwebtoken";

const service = new CuentaService();

export const crearCuenta = async (req, res) => {
  try {
    const nuevaCuenta = await service.crearCuenta(req.body);
    const { psw, ...cuentaSegura } = nuevaCuenta.toJSON();
    res.status(201).json(cuentaSegura);
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};

export const login = async (req, res) => {
  try {

    const { mail, password } = req.body;

    if (!mail || !password) {
      return res.status(400).json({
        error: "Mail y contraseña son requeridos"
      });
    }

    const cuenta = await service.login(mail, password);
    const cuentaJSON = cuenta.toJSON();

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no definido");
    }

    const token = jwt.sign(
      {
        id: cuentaJSON.id_cuenta,
        rol: cuentaJSON.id_tipo_cuenta,
        local: cuentaJSON.id_local 
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "2h"
      }
    );

    return res.status(200).json({
      token,
      usuario: {
        id: cuentaJSON.id_cuenta,
        nombre: cuentaJSON.nombre,
        apellido: cuentaJSON.apellido,
        rol_id: cuentaJSON.id_tipo_cuenta,
        rol_nombre: cuentaJSON.rol?.tipo_cuenta, // 👈 AQUÍ ESTÁ LA CLAVE
        local: cuentaJSON.id_local,
        local_nombre: cuentaJSON.Local?.nombre_local
      }
    });

  } catch (error) {
    console.error("ERROR LOGIN:", error.message);
    return res.status(401).json({
      error: error.message
    });
  }
};