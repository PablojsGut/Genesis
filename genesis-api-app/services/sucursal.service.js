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

const geocodificarDireccion = async (texto) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(texto)}&limit=1&countrycodes=cl`,
      { headers: { "User-Agent": "GenesisApp/1.0" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    return `https://maps.google.com/?q=${data[0].lat},${data[0].lon}`;
  } catch {
    return null;
  }
};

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
          attributes: ["id_direccion", "direccion", "link_maps"],
        },
        {
          model: Empleado,
          attributes: [],
        },
        {
          model: Cuenta,
          attributes: [],
          where: { id_cuenta },
          through: { attributes: [] }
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

    const [local, sucursales, colores] = await Promise.all([
      Local.findByPk(id_local, {
        attributes: ["id_local", "nombre_local"],
      }),
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [
          { model: Color,     attributes: ["nombre", "codigo_css"] },
          { model: Direccion, attributes: ["id_direccion", "direccion", "link_maps"] },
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
      colores:      colores.map((c) => ({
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
            id_direccion: plain.Direccion?.id_direccion ?? null,
            direccion:    plain.Direccion?.direccion ?? null,
            link_maps:    plain.Direccion?.link_maps ?? null,
          },
        };
      }),
    };
  }

  async updateSucursal(id_sucursal, { nombre, id_color, direccion, link_maps }) {
    const sucursal = await Sucursal.findByPk(id_sucursal, {
      include: [{ model: Direccion }]
    });
    if (!sucursal) throw new Error("Sucursal no encontrada");

    if (nombre) {
      const nombreOcupado = await Sucursal.findOne({
        where: {
          nombre,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");
    }

    if (id_color) {
      const color = await Color.findByPk(id_color);
      if (!color) throw new Error("Color no encontrado");

      const colorOcupado = await Sucursal.findOne({
        where: {
          id_color,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (colorOcupado) throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    if (direccion !== undefined) {
      let linkMapsFinal = link_maps || null;
      if (direccion && !linkMapsFinal) {
        linkMapsFinal = await geocodificarDireccion(direccion);
      }
      await direccionService.update(sucursal.id_direccion, {
        direccion: direccion || null,
        link_maps: linkMapsFinal,
      });
    }

    const camposActualizar = {};
    if (nombre)   camposActualizar.nombre   = nombre;
    if (id_color) camposActualizar.id_color = id_color;

    if (Object.keys(camposActualizar).length > 0) {
      await sucursal.update(camposActualizar);
    }

    return { message: "Sucursal actualizada correctamente" };
  }

  async createSucursal({ nombre, id_color, direccion, link_maps, id_local, id_cuenta }) {
    if (!nombre || !id_color || !id_local || !id_cuenta) {
      throw new Error("Nombre, color, local y cuenta son obligatorios");
    }

    const nombreOcupado = await Sucursal.findOne({ where: { nombre } });
    if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");

    const color = await Color.findByPk(id_color);
    if (!color) throw new Error("Color no encontrado");

    const colorOcupado = await Sucursal.findOne({ where: { id_color } });
    if (colorOcupado) {
      throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    const local = await Local.findByPk(id_local);
    if (!local) throw new Error("Local no encontrado");

    let linkMapsFinal = link_maps || null;
    if (direccion && !linkMapsFinal) {
      linkMapsFinal = await geocodificarDireccion(direccion);
    }

    const t = await sequelize.transaction();
    try {
      const nuevaDireccion = await Direccion.create(
        { direccion: direccion || null, link_maps: linkMapsFinal },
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
          id_direccion: nuevaDireccion.id_direccion,
          direccion:    direccion || null,
          link_maps:    linkMapsFinal,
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