// services/combo.service.js
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import DetalleFuncion from "../models/DetalleFuncion.js";
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";
import DetalleJornadaLocal from "../models/DetalleJornadaLocal.js";
import TipoJornada from "../models/TipoJornada.js";
import { Op } from "sequelize";

export default class CombosService {
  constructor() {}

  async getEmpleadosCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const empleados = await Empleado.findAll({
      attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "apodo"],
      include: [
        {
          model: Sucursal,
          attributes: ["id_sucursal", "nombre"],
          where: { id_local }, // 🔥 filtro por local a través de sucursal
          include: [{ model: Color, attributes: ["codigo_css"] }],
        },
        {
          model: DetalleFuncion,
          include: [
            {
              model: Funcion,
              attributes: ["id_funcion", "nombre"],
              include: [{ model: Color, attributes: ["codigo_css"] }],
            },
          ],
        },
      ],
      order: [["nombre", "ASC"]],
    });

    return empleados.map((emp) => {
      const e = emp.get({ plain: true });

      let display = e.apodo;
      if (!display) {
        display = `${e.nombre} ${e.ap_paterno}`;
        if (e.ap_materno) display += ` ${e.ap_materno.charAt(0)}.`;
      }

      return {
        id_empleado: e.id_empleado,
        display,
        sucursal: {
          id_sucursal: e.Sucursal?.id_sucursal ?? null,
          nombre:      e.Sucursal?.nombre ?? null,
          codigo_css:  e.Sucursal?.Color?.codigo_css ?? null,
        },
        funciones: (e.DetalleFuncions ?? []).map((df) => ({   // 👈 fix
          id_funcion: df.Funcion?.id_funcion ?? null,
          nombre:     df.Funcion?.nombre ?? null,
          codigo_css: df.Funcion?.Color?.codigo_css ?? null,
        })),
      };
    });
  }

  async getSucursalesCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const sucursales = await Sucursal.findAll({
      where: { id_local },
      attributes: ["id_sucursal", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]],
    });

    return sucursales.map((s) => {
      const plain = s.get({ plain: true });
      return {
        id_sucursal: plain.id_sucursal,
        nombre:      plain.nombre,
        codigo_css:  plain.Color?.codigo_css ?? null,
      };
    });
  }

  async getFuncionesCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const funciones = await Funcion.findAll({
      where: { id_local },
      attributes: ["id_funcion", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]],
    });

    return funciones.map((f) => {
      const plain = f.get({ plain: true });
      return {
        id_funcion: plain.id_funcion,
        nombre:     plain.nombre,
        codigo_css: plain.Color?.codigo_css ?? null,
      };
    });
  }

  async getDisponibilidadesCombo() {
    const tipos = await TipoDisponibilidad.findAll({
      attributes: ["id_tipo_disponibilidad", "tipo_disponibilidad"],
      order: [["tipo_disponibilidad", "ASC"]],
    });

    // TipoDisponibilidad no tiene Color en el modelo,
    // se retorna igual para mantener consistencia con los otros CBOs
    return tipos.map((t) => {
      const plain = t.get({ plain: true });
      return {
        id_tipo_disponibilidad: plain.id_tipo_disponibilidad,
        nombre:                 plain.tipo_disponibilidad,
        codigo_css:             null,
      };
    });
  }

  async getJornadasCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const hoy = new Date().toISOString().split("T")[0];

    const detalles = await DetalleJornadaLocal.findAll({
      where: { id_local },
      include: [
        {
          model: TipoJornada,
          attributes: ["id_jornada", "jornada", "cant_horas", "fecha_aplicarse", "fecha_termino"],
          where: {
            // Ya empezó a aplicar (o no tiene inicio definido)
            [Op.and]: [
              {
                [Op.or]: [
                  { fecha_aplicarse: null },
                  { fecha_aplicarse: { [Op.lte]: hoy } },
                ],
              },
              // Aún no termina (o no tiene término definido)
              {
                [Op.or]: [
                  { fecha_termino: null },
                  { fecha_termino: { [Op.gte]: hoy } },
                ],
              },
            ],
          },
        },
      ],
    });

    return detalles.map((d) => {
      const j = d.TipoJornada;
      const horas = j.cant_horas ? j.cant_horas.split(":")[0] : null;
      const texto = horas
        ? `${j.jornada.toUpperCase()} (${horas} hrs.)`
        : j.jornada.toUpperCase();

      return {
        id_jornada: j.id_jornada,
        jornada: j.jornada,
        cant_horas: j.cant_horas,
        texto,
      };
    });
  }

  async getComboPantallaEmpleados(id_local) {
    const [sucursales, funciones, disponibilidades, jornadas] = await Promise.all([
      this.getSucursalesCombo(id_local),
      this.getFuncionesCombo(id_local),
      this.getDisponibilidadesCombo(),
      this.getJornadasCombo(id_local),  // 👈
    ]);

    return { sucursales, funciones, disponibilidades, jornadas };
  }
}