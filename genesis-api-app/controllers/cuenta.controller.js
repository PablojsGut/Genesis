// controllers/cuenta.controller.js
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

export const getCuentasByLocal = async (req, res) => {
  try {
    const id_local         = req.user.local;
    const id_cuenta_propia = req.user.id;   // 👈 cuenta logueada
    const data = await service.getCuentasByLocal(id_local, id_cuenta_propia);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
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

export const crearCuentaPorAdmin = async (req, res) => {
  try {
    const id_local = req.user.local;
    const { nombre, apellido, mail, id_tipo_cuenta, sucursales } = req.body;

    const data = await service.crearCuentaPorAdmin({
      nombre,
      apellido,
      mail,
      id_tipo_cuenta,
      sucursales: sucursales ?? [],
      id_local,
    });

    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const recuperarContrasena = async (req, res) => {
  try {
    const { mail } = req.body;
    if (!mail) return res.status(400).json({ error: "El correo es requerido" });

    const data = await service.recuperarContrasena(mail);
    res.json(data);
  } catch (err) {
    console.error("ERROR recuperar contraseña:", err.message);
    res.status(500).json({ error: "No se pudo procesar la solicitud" });
  }
};

export const getMiCuenta = async (req, res) => {
  try {
    const data = await service.getMiCuenta(req.user.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMiCuenta = async (req, res) => {
  try {
    const { nombre, apellido, psw_actual, psw_nueva } = req.body;
    const data = await service.updateMiCuenta(req.user.id, { nombre, apellido, psw_actual, psw_nueva });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSucursalCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const { id_sucursal } = req.body;

    const data = await service.updateSucursalCuenta(id, { id_sucursal }, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;

    const data = await service.deleteCuenta(id, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};