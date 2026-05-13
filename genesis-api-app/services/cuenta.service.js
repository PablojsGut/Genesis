import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Local from "../models/Local.js";
import argon2 from "argon2";
import crypto from "crypto";
import nodemailer from "nodemailer";

import { sequelize } from "../config/database.js";

const MAX_INTENTOS       = 5;
const ID_TIPO_SUPERVISOR = 2;

// 🔹 Generador de contraseña alfanumérica.
//    Excluye 0/O/o y 1/I/l para evitar confusión al copiar del correo.
function generarPasswordAlfanumerico(length = 10) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[bytes[i] % chars.length];
  }
  return result;
}

export default class CuentaService {

  getPepper() {
    return process.env.PEPPER;
  }

  getMailer() {
    return nodemailer.createTransport({
      host:   process.env.MAIL_HOST,
      port:   Number(process.env.MAIL_PORT), // 465
      secure: true,   // 👈 true para 465, false para 587
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // 👈 necesario para servidores cPanel con cert propio
      },
    });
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
          attributes: ["nombre_local", "suspendido"] // 👈 AQUÍ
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

    if (cuenta.Local?.suspendido) {
      throw new Error(
        "Tu local se encuentra suspendido por pagos pendientes. Contacta al área comercial."
      );
    }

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

  async updateSucursalCuenta(id_cuenta, { id_sucursal }, id_local) {
    // ── 1. Validaciones de entrada ────────────────────────────────────
    if (!id_sucursal) throw new Error("Debe especificar una sucursal");
    if (!id_local)   throw new Error("id_local es requerido");

    // ── 2. Validar cuenta objetivo ────────────────────────────────────
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    if (cuenta.id_local !== id_local) {
      throw new Error("No tienes permiso para editar esta cuenta");
    }

    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden editar cuentas de supervisor");
    }

    // ── 3. Validar que la sucursal nueva pertenezca al local ──────────
    const sucursal = await Sucursal.findOne({
      where: { id_sucursal, id_local },
    });
    if (!sucursal) {
      throw new Error("La sucursal no pertenece a tu local");
    }

    // ── 4. Reemplazar la asignación (supervisor = 1 sucursal) ─────────
    const t = await sequelize.transaction();
    try {
      await DetalleCuentaSucursal.destroy({
        where: { id_cuenta },
        transaction: t,
      });

      await DetalleCuentaSucursal.create(
        { id_cuenta, id_sucursal, registro: new Date() },
        { transaction: t }
      );

      await t.commit();
      return { message: "Sucursal actualizada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async deleteCuenta(id_cuenta, id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    // ── 1. Validar cuenta objetivo ────────────────────────────────────
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    if (cuenta.id_local !== id_local) {
      throw new Error("No tienes permiso para eliminar esta cuenta");
    }

    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden eliminar cuentas de supervisor");
    }

    // ── 2. Eliminar en cascada (transacción) ──────────────────────────
    const t = await sequelize.transaction();
    try {
      // 2.1 Borrar asignaciones de sucursales
      await DetalleCuentaSucursal.destroy({
        where: { id_cuenta },
        transaction: t,
      });

      // 2.2 Borrar la cuenta
      await cuenta.destroy({ transaction: t });

      await t.commit();
      return { message: "Cuenta eliminada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async recuperarContrasena(mail) {
    const cuenta = await Cuenta.findOne({ where: { mail } });

    // Respuesta genérica siempre (anti-enumeración)
    if (!cuenta) return { message: "Si el correo existe, recibirás las instrucciones." };

    // 🔹 Contraseña temporal alfanumérica
    const tempPsw = generarPasswordAlfanumerico(10);

    const hash = await argon2.hash(tempPsw + this.getPepper(), {
      type:        argon2.argon2id,
      memoryCost:  2 ** 16,
      timeCost:    3,
      parallelism: 1,
      hashLength:  32,
    });

    // ── Guardar estado anterior por si falla el correo ────────────────
    //    No incluyo `activada` porque ya no la modificamos aquí.
    const estadoAnterior = {
      psw:               cuenta.psw,
      bloqueada:         cuenta.bloqueada,
      intentos_fallidos: cuenta.intentos_fallidos,
      fecha_bloqueo:     cuenta.fecha_bloqueo,
    };

    // ── Actualizar cuenta ─────────────────────────────────────────────
    //    La cuenta queda con psw temporal y desbloqueada para poder
    //    iniciar sesión, PERO `activada` no se toca: la activación real
    //    ocurre cuando el usuario cambia su contraseña en `updateMiCuenta`.
    await cuenta.update({
      psw:               hash,
      bloqueada:         false,
      intentos_fallidos: 0,
      fecha_bloqueo:     null,
    });

    // ── Intentar enviar correo — revertir si falla ────────────────────
    try {
      const mailer = this.getMailer();

      // Verificar conexión antes de enviar
      await mailer.verify();

      await mailer.sendMail({
        from:    process.env.MAIL_FROM,
        to:      mail,
        subject: "Genesis — Contraseña temporal",
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
            <h2 style="color:#0d6efd">Genesis</h2>
            <p>Hola <strong>${cuenta.nombre}</strong>,</p>
            <p>Tu contraseña temporal es:</p>
            <div style="font-size:24px;font-weight:bold;letter-spacing:3px;
                        background:#f0f4ff;padding:16px;border-radius:8px;
                        text-align:center;color:#0d6efd;font-family:monospace">
              ${tempPsw}
            </div>
            <p style="margin-top:16px;color:#6c757d;font-size:13px">
              Inicia sesión con esta contraseña y cámbiala desde la sección
              "Mi Cuenta". Tu cuenta quedará activada al definir tu nueva contraseña.
              Si no solicitaste esto, ignora este correo.
            </p>
          </div>
        `,
      });

    } catch (mailError) {
      // 🔹 Revertir cambios en la cuenta si el correo falló
      console.error("❌ Error enviando correo, revirtiendo cambios:", mailError.message);
      await cuenta.update(estadoAnterior);
      throw new Error("No se pudo enviar el correo. Intenta más tarde.");
    }

    return { message: "Si el correo existe, recibirás las instrucciones." };
  }

  async getMiCuenta(id_cuenta) {
    const cuenta = await Cuenta.findByPk(id_cuenta, {
      attributes: ["id_cuenta", "nombre", "apellido", "mail"],
      include: [{ model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] }],
    });
    if (!cuenta) throw new Error("Cuenta no encontrada");
    const plain = cuenta.get({ plain: true });
    return {
      id_cuenta: plain.id_cuenta,
      nombre:    plain.nombre,
      apellido:  plain.apellido,
      mail:      plain.mail,
      tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
    };
  }

  async updateMiCuenta(id_cuenta, { nombre, apellido, psw_actual, psw_nueva }) {
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    const camposActualizar = {};

    if (nombre)   camposActualizar.nombre   = nombre;
    if (apellido) camposActualizar.apellido = apellido;

    // ── Cambio de contraseña ──────────────────────────────────────────
    if (psw_nueva) {
      if (!psw_actual) throw new Error("Debes ingresar tu contraseña actual");

      const valido = await argon2.verify(cuenta.psw, psw_actual + this.getPepper());
      if (!valido) throw new Error("La contraseña actual es incorrecta");

      if (psw_nueva.length < 8 || psw_nueva.length > 15) {
        throw new Error("La nueva contraseña debe tener entre 8 y 15 caracteres");
      }

      camposActualizar.psw = await argon2.hash(psw_nueva + this.getPepper(), {
        type:        argon2.argon2id,
        memoryCost:  2 ** 16,
        timeCost:    3,
        parallelism: 1,
        hashLength:  32,
      });

      // 🔹 Si la cuenta no estaba activada (primera contraseña real
      //    después de la temporal), activarla recién ahora.
      if (!cuenta.activada) {
        camposActualizar.activada = true;
      }
    }

    if (Object.keys(camposActualizar).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    await cuenta.update(camposActualizar);
    return { message: "Datos actualizados correctamente" };
  }
}