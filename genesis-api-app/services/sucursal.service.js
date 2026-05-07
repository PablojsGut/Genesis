import { Op, fn, col } from "sequelize";
import dayjs from "dayjs";
import { sequelize } from "../config/database.js";

import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Direccion from "../models/Direccion.js";
import Empleado from "../models/Empleado.js";
import Cuenta from "../models/Cuenta.js";
import Local from "../models/Local.js";
import Horario from "../models/Horario.js";
import ReglaTurno from "../models/ReglaTurno.js";
import NombreHuellero from "../models/NombreHuellero.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DireccionService from "./direccion.service.js";
const direccionService = new DireccionService();

export default class SucursalService {
  constructor() {}

  async getSucursalesByCuenta(id_cuenta) {
    return await Sucursal.findAll({

      attributes: {
        include: [
          [fn("COUNT", col("Empleados.id_empleado")), "empleados_count"]
        ]
      },

      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"],
        },
        {
          model: Direccion,
          attributes: ["calle", "num", "dpto", "id_comuna"],
        },
        {
          model: Empleado,
          attributes: [],
        },
        {
          model: Cuenta,
          attributes: [],
          where: { id_cuenta }, // 🔥 FILTRO REAL
          through: { attributes: [] } // no traer tabla intermedia
        }
      ],

      group: [
        "Sucursal.id_sucursal",
        "Color.id_color",
        "Direccion.id_direccion"
      ]
    });
  }

  async getListaSucursales(id_local) {
    if (!id_local) {
      throw new Error("id_local es requerido");
    }

    const sucursales = await Sucursal.findAll({
      attributes: ["id_sucursal", "nombre"],
      where: { id_local },
      include: [
        {
          model: Color,
          attributes: ["codigo_css"]
        }
      ],
      order: [["nombre", "ASC"]]
    });

    if (!sucursales || sucursales.length === 0) {
      throw new Error("No hay sucursales para este local");
    }

    return sucursales.map(s => {
      const plain = s.get({ plain: true });
      return {
        id_sucursal: plain.id_sucursal,
        nombre: plain.nombre,
        codigo_css: plain.Color?.codigo_css ?? null
      };
    });
  }

  async getSucursalesByLocal(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    // 🔹 Las tres consultas en paralelo
    const [local, sucursales, colores] = await Promise.all([
      Local.findByPk(id_local, {
        attributes: ["id_local", "nombre_local"],
      }),
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [
          { model: Color,     attributes: ["nombre", "codigo_css"] },
          { model: Direccion, attributes: ["calle", "num", "dpto", "id_comuna"] },
        ],
        order: [["nombre", "ASC"]],
      }),
      Color.findAll({
        attributes: ["id_color", "nombre", "codigo_css"],
        order: [["nombre", "ASC"]],
      }),
    ]);

    if (!local) throw new Error("Local no encontrado");

    return {
      id_local:     local.id_local,
      nombre_local: local.nombre_local,
      colores:      colores.map((c) => ({       // 👈 va antes de sucursales
        id_color:   c.id_color,
        nombre:     c.nombre,
        codigo_css: c.codigo_css,
      })),
      sucursales: sucursales.map((s) => {
        const plain = s.get({ plain: true });
        return {
          id_sucursal: plain.id_sucursal,
          nombre:      plain.nombre,
          Color: {
            nombre:     plain.Color?.nombre ?? null,
            codigo_css: plain.Color?.codigo_css ?? null,
          },
          Direccion: {
            calle:     plain.Direccion?.calle ?? null,
            num:       plain.Direccion?.num ?? null,
            dpto:      plain.Direccion?.dpto ?? null,
            id_comuna: plain.Direccion?.id_comuna ?? null,
          },
        };
      }),
    };
  }

  async updateSucursal(id_sucursal, { nombre, id_color, direccion }) {
    // ── 1. Validar que la sucursal existe ──
    const sucursal = await Sucursal.findByPk(id_sucursal, {
      include: [{ model: Direccion }]
    });
    if (!sucursal) throw new Error("Sucursal no encontrada");

    // ── 2. Validar nombre único (excluir la propia sucursal) ──
    if (nombre) {
      const nombreOcupado = await Sucursal.findOne({
        where: {
          nombre,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");
    }

    // ── 3. Validar color ──
    if (id_color) {
      const color = await Color.findByPk(id_color);
      if (!color) throw new Error("Color no encontrado");

      // Color único entre sucursales (excluir la propia)
      const colorOcupado = await Sucursal.findOne({
        where: {
          id_color,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (colorOcupado) throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    // ── 4. Actualizar dirección en su propia fila ──
    if (direccion) {
      const { calle, num, dpto, id_comuna } = direccion;

      if (!calle || !num || !id_comuna) {
        throw new Error("Calle, número y comuna son obligatorios en la dirección");
      }

      await direccionService.update(sucursal.id_direccion, {
        calle,
        num,
        dpto: dpto ?? null,
        id_comuna,
      });
    }

    // ── 5. Actualizar sucursal ──
    const camposActualizar = {};
    if (nombre)   camposActualizar.nombre   = nombre;
    if (id_color) camposActualizar.id_color = id_color;

    if (Object.keys(camposActualizar).length > 0) {
      await sucursal.update(camposActualizar);
    }

    return { message: "Sucursal actualizada correctamente" };
  }

  async createSucursal({ nombre, id_color, direccion, id_local, id_cuenta }) {
    // ── Validaciones ──────────────────────────────────────────────────
    if (!nombre || !id_color || !id_local || !id_cuenta) {
      throw new Error("Nombre, color, local y cuenta son obligatorios");
    }

    const { calle, num, dpto, id_comuna } = direccion ?? {};
    if (!calle || !num || !id_comuna) {
      throw new Error("Calle, número y comuna son obligatorios en la dirección");
    }

    // ── Nombre único ──────────────────────────────────────────────────
    const nombreOcupado = await Sucursal.findOne({ where: { nombre } });
    if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");

    // ── Color válido y único ──────────────────────────────────────────
    const color = await Color.findByPk(id_color);
    if (!color) throw new Error("Color no encontrado");

    const colorOcupado = await Sucursal.findOne({ where: { id_color } });
    if (colorOcupado) {
      throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    // ── Local válido ──────────────────────────────────────────────────
    const local = await Local.findByPk(id_local);
    if (!local) throw new Error("Local no encontrado");

    // ── Transacción: Direccion → Sucursal → DetalleCuentaSucursal ─────
    const t = await sequelize.transaction();
    try {
      const nuevaDireccion = await Direccion.create(
        { calle, num, dpto: dpto ?? null, id_comuna },
        { transaction: t }
      );

      const nuevaSucursal = await Sucursal.create(
        {
          nombre,
          id_color,
          id_local,
          id_direccion: nuevaDireccion.id_direccion,
        },
        { transaction: t }
      );

      // 🔹 Asignar la sucursal a la cuenta del admin que la creó
      await DetalleCuentaSucursal.create(
        {
          id_cuenta,
          id_sucursal: nuevaSucursal.id_sucursal,
          registro:    new Date(),
        },
        { transaction: t }
      );

      await t.commit();

      return {
        id_sucursal: nuevaSucursal.id_sucursal,
        nombre:      nuevaSucursal.nombre,
        Color: {
          nombre:     color.nombre,
          codigo_css: color.codigo_css,
        },
        Direccion: {
          calle,
          num,
          dpto:      dpto ?? null,
          id_comuna,
        },
      };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async deleteSucursal(id_sucursal) {
    // ── 1. Validar que la sucursal existe ─────────────────────────────
    const sucursal = await Sucursal.findByPk(id_sucursal);
    if (!sucursal) throw new Error("Sucursal no encontrada");

    // ── 2. Bloqueo duro: empleados asignados ──────────────────────────
    const empleadosCount = await Empleado.count({ where: { id_sucursal } });
    if (empleadosCount > 0) {
      const palabra = empleadosCount === 1 ? "empleado asignado" : "empleados asignados";
      throw new Error(
        `No se puede eliminar la sucursal: tiene ${empleadosCount} ${palabra}`
      );
    }

    // ── 3. Bloqueo por horarios recientes (últimos 3 meses) ───────────
    // Corte = primer día del mes, 3 meses atrás respecto a hoy.
    const cutoff = dayjs().subtract(3, "month").startOf("month").format("YYYY-MM-DD");

    const horarioReciente = await Horario.findOne({
      where: {
        id_sucursal,
        fecha: { [Op.gte]: cutoff },
      },
    });

    if (horarioReciente) {
      throw new Error(
        `No se puede eliminar la sucursal: tiene horarios desde el ${dayjs(cutoff).format("DD/MM/YYYY")} en adelante`
      );
    }

    // ── 4. Eliminación en cascada (transacción) ───────────────────────
    const id_direccion = sucursal.id_direccion;
    const t = await sequelize.transaction();
    try {
      // 4.1 Tabla de unión Cuenta ↔ Sucursal
      await DetalleCuentaSucursal.destroy({ where: { id_sucursal }, transaction: t });

      // 4.2 Nombres del huellero registrados en esta sucursal
      await NombreHuellero.destroy({ where: { id_sucursal }, transaction: t });

      // 4.3 Reglas de turno definidas para esta sucursal
      await ReglaTurno.destroy({ where: { id_sucursal }, transaction: t });

      // 4.4 Horarios antiguos (todos los que existan, ya validamos que ninguno es reciente)
      await Horario.destroy({ where: { id_sucursal }, transaction: t });

      // 4.5 La sucursal
      await sucursal.destroy({ transaction: t });

      // 4.6 La dirección propia de la sucursal (relación 1:1 según createSucursal)
      await Direccion.destroy({ where: { id_direccion }, transaction: t });

      await t.commit();
      return { message: "Sucursal eliminada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}