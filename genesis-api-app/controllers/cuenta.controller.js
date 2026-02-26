// controllers/cuenta.controller.js
import CuentaService from "../services/cuenta.service.js";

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

    // ⚠ Nunca devolver hash
    const { psw, intentos_fallidos, ...cuentaSegura } = cuenta.toJSON();

    res.json({
      message: "Login exitoso",
      user: cuentaSegura
    });

  } catch (error) {
    res.status(401).json({
      error: error.message || "Credenciales inválidas"
    });
  }
};