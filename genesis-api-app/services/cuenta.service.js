// services/cuenta.service.js
import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import AuditoriaCuenta from "../models/AuditoriaCuenta.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Local from "../models/Local.js";

import { sequelize } from "../config/database.js";
import { normalizarCodigo } from "../middleware/security.js";
import CodigoCuentaService from "./codigo_cuenta.service.js";

const codigoService = new CodigoCuentaService();
const ID_TIPO_SUPERVISOR = 2;

export default class CuentaService {

  async registrarAuditoria({ accion, id_cuenta, datos_anteriores = null, datos_nuevos = null }) {
    await AuditoriaCuenta.create({
      tabla: "Cuenta",
      accion,
      registro_id: String(id_cuenta),
      id_cuenta,
      datos_anteriores,
      datos_nuevos,
    });
  }

  // ============================================================
  //  LOGIN passwordless — FASE 1: solicitar código
  // ============================================================
  async solicitarCodigo(mail) {
    if (!mail) throw new Error("El correo es requerido");

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [{ model: Local, attributes: ["nombre_local", "suspendido"] }],
    });

    // Anti-enumeración: si no existe, mensaje genérico
    if (!cuenta) {
      return { message: "Si el correo existe, recibirás un código de acceso." };
    }

    if (cuenta.bloqueada) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "cuenta_bloqueada" },
      });
      throw new Error("La cuenta se encuentra bloqueada.");
    }

    if (cuenta.Local?.suspendido) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "local_suspendido" },
      });
      throw new Error("Tu local se encuentra suspendido por pagos pendientes. Contacta al área comercial.");
    }

    // Genera código y lo envía. Si falla el envío, no dejes el código en BD.
    const t = await sequelize.transaction();
    let visual, expira_en;
    try {
      const r = await codigoService.generarCodigo(cuenta.id_cuenta, { transaction: t });
      visual = r.visual;
      expira_en = r.expira_en;
      await t.commit();
    } catch (err) {
      await t.rollback();
      throw err;
    }

    try {
      await codigoService.enviarCodigoLogin({
        mail: cuenta.mail,
        nombre: cuenta.nombre,
        codigoVisual: visual,
      });
    } catch (mailErr) {
      console.error("❌ Error enviando código:", mailErr.message);
      throw new Error("No se pudo enviar el correo. Intenta más tarde.");
    }

    await this.registrarAuditoria({
      accion: "LOGIN_REQUEST",
      id_cuenta: cuenta.id_cuenta,
      datos_nuevos: { expira_en },
    });

    return { message: "Si el correo existe, recibirás un código de acceso." };
  }

  // ============================================================
  //  LOGIN passwordless — FASE 2: verificar código
  // ============================================================
  async verificarCodigo(mail, codigoInput) {
    if (!mail || !codigoInput) {
      throw new Error("Correo y código son requeridos");
    }
    const codigo = normalizarCodigo(codigoInput);
    if (codigo.length !== 6) {
      throw new Error("El código debe tener 6 caracteres.");
    }

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
        { model: Local, attributes: ["nombre_local", "suspendido"] },
      ],
    });

    if (!cuenta) {
      throw new Error("Código o correo inválidos.");
    }
    if (cuenta.bloqueada) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "cuenta_bloqueada" },
      });
      throw new Error("La cuenta se encuentra bloqueada.");
    }
    if (cuenta.Local?.suspendido) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "local_suspendido" },
      });
      throw new Error("Tu local se encuentra suspendido por pagos pendientes. Contacta al área comercial.");
    }

    const resultado = await codigoService.validarCodigo(cuenta.id_cuenta, codigo);

    if (!resultado.ok) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: resultado.motivo },
      });
      throw new Error(resultado.motivo);
    }

    // ✅ código válido: si la cuenta no estaba activada, se activa ahora
    if (!cuenta.activada) {
      await cuenta.update({ activada: true });
    }

    await this.registrarAuditoria({
      accion: "LOGIN_OK",
      id_cuenta: cuenta.id_cuenta,
    });

    return cuenta;
  }

  // ============================================================
  //  Listado de cuentas del local (igual que antes)
  // ============================================================
  async getCuentasByLocal(id_local, id_cuenta_propia) {
    if (!id_local) throw new Error("id_local es requerido");

    const [cuentas, sucursalesLocal, tiposCuenta] = await Promise.all([
      Cuenta.findAll({
        where: { id_local },
        attributes: [
          "id_cuenta", "nombre", "apellido", "mail",
          "bloqueada", "fecha_bloqueo", "activada",
        ],
        include: [
          { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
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
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [{ model: Color, attributes: ["codigo_css"] }],
        order: [["nombre", "ASC"]],
      }),
      TipoCuenta.findAll({
        attributes: ["id_tipo_cuenta", "tipo_cuenta", "precio"],
        order: [["id_tipo_cuenta", "ASC"]],
      }),
    ]);

    const mapear = (c) => {
      const plain = c.get({ plain: true });
      return {
        id_cuenta: plain.id_cuenta,
        nombre: plain.nombre,
        apellido: plain.apellido,
        mail: plain.mail,
        tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
        activada: plain.activada,
        bloqueada: plain.bloqueada,
        fecha_bloqueo: plain.fecha_bloqueo ?? null,
        sucursales: (plain.DetalleCuentaSucursals ?? []).map((d) => ({
          id_sucursal: d.id_sucursal,
          nombre: d.Sucursal?.nombre ?? null,
          codigo_css: d.Sucursal?.Color?.codigo_css ?? null,
          registro: d.registro,
        })),
      };
    };

    const mi_cuenta = cuentas.find((c) => c.id_cuenta === id_cuenta_propia);
    const otras = cuentas.filter((c) => c.id_cuenta !== id_cuenta_propia);

    return {
      mi_cuenta: mi_cuenta ? mapear(mi_cuenta) : null,
      cuentas: otras.map(mapear),
      sucursales_local: sucursalesLocal.map((s) => {
        const p = s.get({ plain: true });
        return {
          id_sucursal: p.id_sucursal,
          nombre: p.nombre,
          codigo_css: p.Color?.codigo_css ?? null,
        };
      }),
      tipos_cuenta: tiposCuenta.map((t) => ({
        id_tipo_cuenta: t.id_tipo_cuenta,
        tipo_cuenta: t.tipo_cuenta,
        precio: parseFloat(t.precio),
      })),
    };
  }

  // ============================================================
  //  Crear cuenta por admin (sin psw)
  // ============================================================
  async crearCuentaPorAdmin({
    nombre, apellido, mail, id_tipo_cuenta, sucursales = [], id_local,
  }) {
    if (!nombre || !apellido || !mail || !id_tipo_cuenta || !id_local) {
      throw new Error("Nombre, apellido, mail, tipo de cuenta y local son obligatorios");
    }

    const existe = await Cuenta.findOne({ where: { mail } });
    if (existe) throw new Error("Ya existe una cuenta con ese correo");

    const tipoCuenta = await TipoCuenta.findByPk(id_tipo_cuenta);
    if (!tipoCuenta) throw new Error("Tipo de cuenta no válido");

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
      const nuevaCuenta = await Cuenta.create(
        {
          nombre,
          apellido,
          mail,
          id_local,
          id_tipo_cuenta,
          activada: false,   // se activa en su primer login exitoso
          bloqueada: false,
          fecha_bloqueo: null,
        },
        { transaction: t }
      );

      if (sucursales.length > 0) {
        const detalles = sucursales.map((id_sucursal) => ({
          id_cuenta: nuevaCuenta.id_cuenta,
          id_sucursal,
          registro: ahora,
        }));
        await DetalleCuentaSucursal.bulkCreate(detalles, { transaction: t });
      }

      await t.commit();

      try {
        await codigoService.enviarBienvenida({ mail, nombre });
      } catch (mailErr) {
        console.error("⚠️ Cuenta creada pero falló envío de bienvenida:", mailErr.message);
        // no rompemos: la cuenta existe, el correo de bienvenida es informativo
      }

      return { message: "Cuenta creada correctamente" };

    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ============================================================
  //  Actualizar sucursal de un supervisor
  // ============================================================
  async updateSucursalCuenta(id_cuenta, { id_sucursal }, id_local) {
    if (!id_sucursal) throw new Error("Debe especificar una sucursal");
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para editar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden editar cuentas de supervisor");
    }

    const sucursal = await Sucursal.findOne({ where: { id_sucursal, id_local } });
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");

    const t = await sequelize.transaction();
    try {
      await DetalleCuentaSucursal.destroy({ where: { id_cuenta }, transaction: t });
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

  // ============================================================
  //  Eliminar cuenta supervisor
  // ============================================================
  async deleteCuenta(id_cuenta, id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para eliminar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden eliminar cuentas de supervisor");
    }

    const t = await sequelize.transaction();
    try {
      await DetalleCuentaSucursal.destroy({ where: { id_cuenta }, transaction: t });
      // OJO: si tienes FKs hacia CodigoCuenta o AuditoriaCuenta, considera ON DELETE CASCADE
      // o un soft-delete. Por ahora destroy directo.
      await cuenta.destroy({ transaction: t });
      await t.commit();
      return { message: "Cuenta eliminada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ============================================================
  //  Mi cuenta
  // ============================================================
  async getMiCuenta(id_cuenta) {
    const cuenta = await Cuenta.findByPk(id_cuenta, {
      attributes: ["id_cuenta", "nombre", "apellido", "mail"],
      include: [{ model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] }],
    });

    if (!cuenta) throw new Error("Cuenta no encontrada");

    const plain = cuenta.get({ plain: true });
    return {
      id_cuenta: plain.id_cuenta,
      nombre: plain.nombre,
      apellido: plain.apellido,
      mail: plain.mail,
      tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
    };
  }

  async updateMiCuenta(id_cuenta, { nombre, apellido }) {
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    const camposActualizar = {};
    if (nombre) camposActualizar.nombre = nombre;
    if (apellido) camposActualizar.apellido = apellido;

    if (Object.keys(camposActualizar).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    await cuenta.update(camposActualizar);
    return { message: "Datos actualizados correctamente" };
  }
}