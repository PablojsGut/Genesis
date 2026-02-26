// controllers/cuenta.controller.js
import CuentaService from "../services/cuenta.service.js";
import jwt from "jsonwebtoken";

const service = new CuentaService();

// ==========================
// 🔐 CREAR CUENTA
// ==========================
export const crearCuenta = async (req, res) => {
  try {
    const nuevaCuenta = await service.crearCuenta(req.body);

    // ⚠ Nunca devolver password
    const { psw, ...cuentaSegura } = nuevaCuenta.toJSON();

    res.status(201).json(cuentaSegura);
  } catch (error) {
    res.status(400).json({
      error: "No se pudo crear la cuenta"
    });
  }
};

// ==========================
// 🔐 LOGIN
// ==========================
export const login = async (req, res) => {
  try {
    const { mail, password } = req.body;

    if (!mail || !password) {
      return res.status(400).json({
        error: "Mail y contraseña son requeridos"
      });
    }

    const cuenta = await service.login(mail, password);

    // 🎟 Generar JWT
    const token = jwt.sign(
      {
        id: cuenta.id_cuenta,
        rol: cuenta.id_tipo_cuenta
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "2h"
      }
    );

    res.json({
      token,
      usuario: {
        id: cuenta.id_cuenta,
        nombre: cuenta.nombre,
        apellido: cuenta.apellido,
        rol: cuenta.id_tipo_cuenta,
        local: cuenta.id_local
      }
    });

  } catch (error) {
    res.status(401).json({
      error: "Credenciales inválidas"
    });
  }
};