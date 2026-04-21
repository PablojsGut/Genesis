import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Local from "../models/Local.js";
import argon2 from "argon2";

import { sequelize } from "../config/database.js";

const MAX_INTENTOS = 5;

export default class CuentaService {

  getPepper() {
    return process.env.PEPPER;
  }

  async crearCuenta(data) {

    const existe = await Cuenta.findOne({ where: { mail: data.mail } });
    if (existe) throw new Error("No se pudo crear la cuenta");

    const hash = await argon2.hash(data.psw + this.getPepper(), {
      type: argon2.argon2id,
      memoryCost: 2 ** 16,
      timeCost: 3,
      parallelism: 1,
      hashLength: 32
    });

    return await Cuenta.create({
      ...data,
      psw: hash,
      intentos_fallidos: 0,
      bloqueada: false,
      activada: true
    });
  }

  async login(mail, password) {

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        {
          model: TipoCuenta,
          as: "rol",
          attributes: ["tipo_cuenta"]
        },
        {
          model: Local,
          attributes: ["nombre_local"] // 👈 AQUÍ
        }
      ]
    });

    if (!cuenta) {
      throw new Error("Credenciales inválidas");
    }

    const valido = await argon2.verify(
      cuenta.psw,
      password + this.getPepper()
    );

    if (!valido) {
      await this.incrementarIntentos(cuenta);
      throw new Error("Credenciales inválidas");
    }

    await cuenta.update({ intentos_fallidos: 0 });

    return cuenta;
  }

  async incrementarIntentos(cuenta) {

    const nuevosIntentos = cuenta.intentos_fallidos + 1;

    if (nuevosIntentos >= MAX_INTENTOS) {
      await cuenta.update({
        intentos_fallidos: nuevosIntentos,
        bloqueada: true,
        fecha_bloqueo: new Date()
      });
    } else {
      await cuenta.update({
        intentos_fallidos: nuevosIntentos
      });
    }
  }

  async getCuentasByLocal(id_local, id_cuenta_propia) {
    if (!id_local) throw new Error("id_local es requerido");

    // 🔹 Las tres consultas en paralelo
    const [cuentas, sucursalesLocal, tiposCuenta] = await Promise.all([

      Cuenta.findAll({
        where: { id_local },
        attributes: ["id_cuenta", "nombre", "apellido", "mail", "bloqueada", "fecha_bloqueo", "activada"],
        include: [
          {
            model: TipoCuenta,
            as: "rol",
            attributes: ["tipo_cuenta"],
          },
          {
            model: DetalleCuentaSucursal,
            attributes: ["id_sucursal", "registro"],
            include: [
              {
                model: Sucursal,
                attributes: ["nombre"],
                include: [{ model: Color, attributes: ["codigo_css"] }],
              },
            ],
          },
        ],
        order: [["apellido", "ASC"], ["nombre", "ASC"]],
      }),

      // 🔹 Sucursales del local para el formulario de creación
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [{ model: Color, attributes: ["codigo_css"] }],
        order: [["nombre", "ASC"]],
      }),

      // 🔹 Tipos de cuenta con precio para el formulario de creación
      TipoCuenta.findAll({
        attributes: ["id_tipo_cuenta", "tipo_cuenta", "precio"],
        order: [["id_tipo_cuenta", "ASC"]],
      }),

    ]);

    const mapear = (c) => {
      const plain = c.get({ plain: true });
      return {
        id_cuenta:     plain.id_cuenta,
        nombre:        plain.nombre,
        apellido:      plain.apellido,
        mail:          plain.mail,
        tipo_cuenta:   plain.rol?.tipo_cuenta ?? null,
        activada:      plain.activada,
        bloqueada:     plain.bloqueada,
        fecha_bloqueo: plain.fecha_bloqueo ?? null,
        sucursales:    (plain.DetalleCuentaSucursals ?? []).map((d) => ({
          id_sucursal: d.id_sucursal,
          nombre:      d.Sucursal?.nombre ?? null,
          codigo_css:  d.Sucursal?.Color?.codigo_css ?? null,
          registro:    d.registro,
        })),
      };
    };

    const mi_cuenta = cuentas.find((c) => c.id_cuenta === id_cuenta_propia);
    const otras     = cuentas.filter((c) => c.id_cuenta !== id_cuenta_propia);

    return {
      mi_cuenta: mi_cuenta ? mapear(mi_cuenta) : null,
      cuentas:   otras.map(mapear),

      // 🔹 Datos de apoyo para los formularios del frontend
      sucursales_local: sucursalesLocal.map((s) => {
        const p = s.get({ plain: true });
        return {
          id_sucursal: p.id_sucursal,
          nombre:      p.nombre,
          codigo_css:  p.Color?.codigo_css ?? null,
        };
      }),

      tipos_cuenta: tiposCuenta.map((t) => ({
        id_tipo_cuenta: t.id_tipo_cuenta,
        tipo_cuenta:    t.tipo_cuenta,
        precio:         parseFloat(t.precio), // DECIMAL viene como string desde MySQL
      })),
    };
  }

  async crearCuentaPorAdmin({ nombre, apellido, mail, id_tipo_cuenta, sucursales = [], id_local }) {
    // ── Validaciones ──────────────────────────────────────────────────
    if (!nombre || !apellido || !mail || !id_tipo_cuenta || !id_local) {
      throw new Error("Nombre, apellido, mail, tipo de cuenta y local son obligatorios");
    }

    const existe = await Cuenta.findOne({ where: { mail } });
    if (existe) throw new Error("Ya existe una cuenta con ese correo");

    const tipoCuenta = await TipoCuenta.findByPk(id_tipo_cuenta);
    if (!tipoCuenta) throw new Error("Tipo de cuenta no válido");

    // Validar que todas las sucursales pertenezcan al local
    if (sucursales.length > 0) {
      const sucursalesDB = await Sucursal.findAll({
        where: { id_sucursal: sucursales, id_local },
      });
      if (sucursalesDB.length !== sucursales.length) {
        throw new Error("Una o más sucursales no pertenecen al local");
      }
    }

    const t = await sequelize.transaction();
    try {
      const ahora = new Date();

      // ── Crear cuenta bloqueada sin contraseña ─────────────────────
      const nuevaCuenta = await Cuenta.create(
        {
          nombre,
          apellido,
          mail,
          psw:               null,   // el usuario la define al activar su cuenta
          id_local,
          id_tipo_cuenta,
          activada:          false,  // inactiva hasta que el usuario configure su psw
          intentos_fallidos: 0,
          bloqueada:         true,
          fecha_bloqueo:     ahora,  // bloqueada desde el momento de creación
        },
        { transaction: t }
      );

      // ── Asignar sucursales ────────────────────────────────────────
      if (sucursales.length > 0) {
        const detalles = sucursales.map((id_sucursal) => ({
          id_cuenta:   nuevaCuenta.id_cuenta,
          id_sucursal,
          registro:    ahora,
        }));

        await DetalleCuentaSucursal.bulkCreate(detalles, { transaction: t });
      }

      await t.commit();

      return {
        id_cuenta:     nuevaCuenta.id_cuenta,
        nombre:        nuevaCuenta.nombre,
        apellido:      nuevaCuenta.apellido,
        mail:          nuevaCuenta.mail,
        tipo_cuenta:   tipoCuenta.tipo_cuenta,
        activada:      false,
        bloqueada:     true,
        fecha_bloqueo: ahora,
        sucursales:    sucursales.map((id_sucursal) => ({ id_sucursal, registro: ahora })),
      };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}