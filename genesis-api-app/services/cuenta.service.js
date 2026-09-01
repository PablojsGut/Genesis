// services/cuenta.service.js
import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleCuenta from "../models/DetalleCuenta.js";
import AuditoriaCuenta from "../models/AuditoriaCuenta.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Local from "../models/Local.js";

import { sequelize } from "../config/database.js";
import { normalizarCodigo } from "../middleware/security.js";
import CodigoCuentaService from "./codigo_cuenta.service.js";

const codigoService = new CodigoCuentaService();
const ID_TIPO_SUPERVISOR = 2;

const ESTADO = {
  ACTIVO: 1,
  INACTIVO: 2,
  BLOQUEADO: 3,
  ELIMINADO: 4,
};

// --- Helpers de estado corregidos ---
function estadosDe(cuenta) {
  // Ahora leerá la propiedad mapeada correctamente por el alias de Sequelize
  return cuenta?.detalles ?? []; 
}

function tieneEstado(cuenta, idEstado) {
  return estadosDe(cuenta).some((d) => d.id_estado === idEstado);
}

function fechaEstado(cuenta, idEstado) {
  const fila = estadosDe(cuenta).find((d) => d.id_estado === idEstado);
  return fila ? fila.registro : null;
}

export default class CuentaService {

  // ============================================================
  //  Auditoría — acciones DE USUARIO -> AuditoriaCuenta
  // ============================================================
  async registrarAuditoria(
    {
      accion,
      id_cuenta,
      registro_id = null,
      tabla = "Cuenta",
      datos_anteriores = null,
      datos_nuevos = null,
    },
    { transaction = null } = {}
  ) {
    await AuditoriaCuenta.create(
      {
        tabla,
        accion,
        registro_id: String(registro_id ?? id_cuenta),
        id_cuenta,
        datos_anteriores,
        datos_nuevos,
      },
      { transaction }
    );
  }

  // ============================================================
  //  LOGIN passwordless - FASE 1: solicitar código
  // ============================================================
  async solicitarCodigo(mail) {
    if (!mail) throw new Error("El correo es requerido");

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        { model: Local, attributes: ["nombre_local", "suspendido"] },
        // CORRECCIÓN: Agregado 'as: "detalles"' para evitar fallas en los helpers de estado
        { model: DetalleCuenta, as: "detalles", attributes: ["id_estado", "registro"] },
      ],
    });

    // Anti-enumeración: si no existe o está eliminada -> mensaje genérico
    if (!cuenta || tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      return { message: "Si el correo existe, recibirás un código de acceso." };
    }

    if (tieneEstado(cuenta, ESTADO.BLOQUEADO)) {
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
      console.error("Error enviando código:", mailErr.message);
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
  //  LOGIN passwordless - FASE 2: verificar código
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
        { model: DetalleCuenta, as: "detalles", attributes: ["id_estado", "registro"] },
      ],
    });

    if (!cuenta || tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      throw new Error("Código o correo inválidos.");
    }
    
    if (tieneEstado(cuenta, ESTADO.BLOQUEADO)) {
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

    // DEBUG para trazar la respuesta del microservicio/servicio de códigos
    console.log(`[AUTH] Validando código para cuenta ${cuenta.id_cuenta}. Código: ${codigo}`);
    const resultado = await codigoService.validarCodigo(cuenta.id_cuenta, codigo);
    console.log("[AUTH] Resultado de validarCodigo:", resultado);

    if (!resultado.ok) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: resultado.motivo },
      });
      throw new Error(resultado.motivo); 
    }

    // Código válido. Activación en primer login: INACTIVO -> ACTIVO
    let activadaAhora = false;
    if (!tieneEstado(cuenta, ESTADO.ACTIVO)) {
      const t = await sequelize.transaction();
      try {
        await DetalleCuenta.destroy({
          where: { id_cuenta: cuenta.id_cuenta, id_estado: ESTADO.INACTIVO },
          transaction: t,
        });
        await DetalleCuenta.create(
          { id_cuenta: cuenta.id_cuenta, id_estado: ESTADO.ACTIVO, registro: new Date() },
          { transaction: t }
        );
        await t.commit();
        activadaAhora = true;
      } catch (err) {
        await t.rollback();
        throw err;
      }
    }

    await this.registrarAuditoria({
      accion: "LOGIN_OK",
      id_cuenta: cuenta.id_cuenta,
      datos_nuevos: activadaAhora ? { activada: true } : null,
    });

    return cuenta;
  }

  // ============================================================
  //  Listado de cuentas del local
  // ============================================================
  async getCuentasByLocal(id_local, id_cuenta_propia) {
    if (!id_local) throw new Error("id_local es requerido");

    const [cuentas, sucursalesLocal, tiposCuenta] = await Promise.all([
      Cuenta.findAll({
        where: { id_local },
        attributes: ["id_cuenta", "nombre", "apellido", "mail"],
        include: [
          { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
          // CORRECCIÓN: Agregado 'as: "detalles"' junto a separate: true
          { model: DetalleCuenta, as: "detalles", attributes: ["id_cuenta", "id_estado", "registro"], separate: true },
          {
            model: DetalleCuentaSucursal,
            attributes: ["id_cuenta", "id_sucursal", "registro"],
            separate: true,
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

    const visibles = cuentas.filter((c) => !tieneEstado(c, ESTADO.ELIMINADO));

    const mapear = (c) => {
      const activada = tieneEstado(c, ESTADO.ACTIVO);
      const bloqueada = tieneEstado(c, ESTADO.BLOQUEADO);
      const fecha_bloqueo = fechaEstado(c, ESTADO.BLOQUEADO);
      const plain = c.get({ plain: true });
      return {
        id_cuenta: plain.id_cuenta,
        nombre: plain.nombre,
        apellido: plain.apellido,
        mail: plain.mail,
        tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
        activada,
        bloqueada,
        fecha_bloqueo: fecha_bloqueo ?? null,
        sucursales: (plain.DetalleCuentaSucursals ?? []).map((d) => ({
          id_sucursal: d.id_sucursal,
          nombre: d.Sucursal?.nombre ?? null,
          codigo_css: d.Sucursal?.Color?.codigo_css ?? null,
          registro: d.registro,
        })),
      };
    };

    const mi_cuenta = visibles.find((c) => c.id_cuenta === id_cuenta_propia);
    const otras = visibles.filter((c) => c.id_cuenta !== id_cuenta_propia);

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
  //  Crear cuenta por admin
  // ============================================================
  async crearCuentaPorAdmin({
    nombre, apellido, mail, id_tipo_cuenta, sucursales = [], id_local, id_actor,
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
        { nombre, apellido, mail, id_local, id_tipo_cuenta },
        { transaction: t }
      );

      await DetalleCuenta.create(
        { id_cuenta: nuevaCuenta.id_cuenta, id_estado: ESTADO.INACTIVO, registro: ahora },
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

      await this.registrarAuditoria(
        {
          accion: "INSERT",
          id_cuenta: nuevaCuenta.id_cuenta,
          datos_nuevos: {
            por: id_actor,
            nombre, apellido, mail, id_tipo_cuenta,
            estado: "INACTIVO",
            sucursales,
          },
        },
        { transaction: t }
      );

      await t.commit();

      try {
        await codigoService.enviarBienvenida({ mail, nombre });
      } catch (mailErr) {
        console.error("Cuenta creada pero falló envío de bienvenida:", mailErr.message);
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
  async updateSucursalCuenta(id_cuenta, { id_sucursal }, id_local, id_actor) {
    if (!id_sucursal) throw new Error("Debe especificar una sucursal");
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta, {
      // CORRECCIÓN: Agregado 'as: "detalles"' para que la validación posterior funcione correctamente
      include: [{ model: DetalleCuenta, as: "detalles", attributes: ["id_estado"] }],
    });
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (tieneEstado(cuenta, ESTADO.ELIMINADO)) throw new Error("La cuenta está eliminada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para editar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden editar cuentas de supervisor");
    }

    const sucursal = await Sucursal.findOne({ where: { id_sucursal, id_local } });
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");

    const anterior = await DetalleCuentaSucursal.findOne({ where: { id_cuenta } });
    const id_sucursal_anterior = anterior ? anterior.id_sucursal : null;

    const t = await sequelize.transaction();
    try {
      await DetalleCuentaSucursal.destroy({ where: { id_cuenta }, transaction: t });
      await DetalleCuentaSucursal.create(
        { id_cuenta, id_sucursal, registro: new Date() },
        { transaction: t }
      );
      await this.registrarAuditoria(
        {
          accion: "UPDATE",
          id_cuenta,
          tabla: "DetalleCuentaSucursal",
          datos_anteriores: { id_sucursal: id_sucursal_anterior },
          datos_nuevos: { id_sucursal, por: id_actor },
        },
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
  //  Eliminar cuenta supervisor - SOFT DELETE
  // ============================================================
  async deleteCuenta(id_cuenta, id_local, id_actor) {
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta, {
      // CORRECCIÓN: Agregado 'as: "detalles"'
      include: [{ model: DetalleCuenta, as: "detalles", attributes: ["id_estado"] }],
    });
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para eliminar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden eliminar cuentas de supervisor");
    }
    if (tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      throw new Error("La cuenta ya está eliminada");
    }

    const t = await sequelize.transaction();
    try {
      await DetalleCuenta.create(
        { id_cuenta, id_estado: ESTADO.ELIMINADO, registro: new Date() },
        { transaction: t }
      );
      await this.registrarAuditoria(
        {
          accion: "DELETE",
          id_cuenta,
          datos_nuevos: { por: id_actor, soft_delete: true },
        },
        { transaction: t }
      );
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
      attributes: ["id_cuenta", "nombre", "apellido", "mail", "id_tipo_cuenta", "id_local"],
      include: [
        { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
        { model: Local, attributes: ["nombre_local"] },
        {
          model: DetalleCuentaSucursal,
          attributes: ["id_sucursal", "registro"],
          separate: true,
          include: [
            {
              model: Sucursal,
              attributes: ["nombre"],
              include: [{ model: Color, attributes: ["codigo_css"] }],
            },
          ],
        },
      ],
    });

    if (!cuenta) throw new Error("Cuenta no encontrada");

    const plain = cuenta.get({ plain: true });
    return {
      id_cuenta: plain.id_cuenta,
      nombre: plain.nombre,
      apellido: plain.apellido,
      mail: plain.mail,
      tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
      // Campos que consume el AuthContext/Navbar del frontend al recargar la
      // página (cuando la sesión se rehidrata desde /cuenta/me y no desde login):
      rol: plain.id_tipo_cuenta,               // rol numérico → guards de ruta
      local: plain.id_local,                   // local numérico
      rol_nombre: plain.rol?.tipo_cuenta ?? null,
      local_nombre: plain.Local?.nombre_local ?? null,
      sucursales: (plain.DetalleCuentaSucursals ?? []).map((d) => ({
        id_sucursal: d.id_sucursal,
        nombre: d.Sucursal?.nombre ?? null,
        codigo_css: d.Sucursal?.Color?.codigo_css ?? null,
      })),
    };
  }

  async updateMiCuenta(id_cuenta, { nombre, apellido }) {
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    const camposActualizar = {};
    const anteriores = {};
    if (nombre && nombre !== cuenta.nombre) {
      camposActualizar.nombre = nombre;
      anteriores.nombre = cuenta.nombre;
    }
    if (apellido && apellido !== cuenta.apellido) {
      camposActualizar.apellido = apellido;
      anteriores.apellido = cuenta.apellido;
    }

    if (Object.keys(camposActualizar).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    const t = await sequelize.transaction();
    try {
      await cuenta.update(camposActualizar, { transaction: t });
      await this.registrarAuditoria(
        {
          accion: "UPDATE",
          id_cuenta,
          datos_anteriores: anteriores,
          datos_nuevos: { ...camposActualizar, por: id_cuenta },
        },
        { transaction: t }
      );
      await t.commit();
      return { message: "Datos actualizados correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}