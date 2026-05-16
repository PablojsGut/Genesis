// controllers/cuenta.controller.js
import CuentaService from "../services/cuenta.service.js";
import jwt from "jsonwebtoken";

const service = new CuentaService();

// ---------- LOGIN passwordless ----------
export const loginSolicitar = async (req, res) => {
  try {
    const { mail } = req.body;
    if (!mail) return res.status(400).json({ error: "El correo es requerido" });

    const data = await service.solicitarCodigo(mail);
    return res.status(200).json(data);

  } catch (error) {
    console.error("ERROR loginSolicitar:", error.message);
    return res.status(400).json({ error: error.message });
  }
};

export const loginVerificar = async (req, res) => {
  try {
    const { mail, codigo } = req.body;
    if (!mail || !codigo) {
      return res.status(400).json({ error: "Correo y código son requeridos" });
    }

    const cuenta = await service.verificarCodigo(mail, codigo);
    const cuentaJSON = cuenta.toJSON();

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no definido");
    }

    const token = jwt.sign(
      {
        id: cuentaJSON.id_cuenta,
        rol: cuentaJSON.id_tipo_cuenta,
        local: cuentaJSON.id_local,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "2h" }
    );

    return res.status(200).json({
      token,
      usuario: {
        id: cuentaJSON.id_cuenta,
        nombre: cuentaJSON.nombre,
        apellido: cuentaJSON.apellido,
        rol_id: cuentaJSON.id_tipo_cuenta,
        rol_nombre: cuentaJSON.rol?.tipo_cuenta,
        local: cuentaJSON.id_local,
        local_nombre: cuentaJSON.Local?.nombre_local,
      },
    });

  } catch (error) {
    console.error("ERROR loginVerificar:", error.message);
    return res.status(401).json({ error: error.message });
  }
};

// ---------- Listado / Admin ----------
export const getCuentasByLocal = async (req, res) => {
  try {
    const id_local = req.user.local;
    const id_cuenta_propia = req.user.id;
    const data = await service.getCuentasByLocal(id_local, id_cuenta_propia);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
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

// ---------- Mi cuenta ----------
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
    const { nombre, apellido } = req.body;
    const data = await service.updateMiCuenta(req.user.id, { nombre, apellido });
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