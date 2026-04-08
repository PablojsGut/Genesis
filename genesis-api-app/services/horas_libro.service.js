// services/horas_libro.service.js
import { Op } from "sequelize";
import HorasLibro from "../models/HorasLibro.js";
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";

export default class HorasLibroService {
  constructor() {}

  // ===============================
  // 📋 Get horas libro por cuenta y mes
  // ===============================
  async getHorasLibroPorCuentaMes(id_cuenta, mes, anio) {
    if (!id_cuenta || !mes || !anio) {
      throw new Error("id_cuenta, mes y anio son requeridos");
    }

    // ── 1. Sucursales asignadas a la cuenta ──
    const detalles = await DetalleCuentaSucursal.findAll({
      where: { id_cuenta },
      attributes: ["id_sucursal"]
    });

    if (!detalles.length) {
      throw new Error("La cuenta no tiene sucursales asignadas");
    }

    const idsSucursales = detalles.map(d => d.id_sucursal);

    // ── 2. Rango de fechas del mes ──
    const fechaInicio = `${anio}-${String(mes).padStart(2, "0")}-01`;
    const fechaFin    = new Date(anio, mes, 0).toISOString().split("T")[0]; // último día del mes

    // ── 3. Empleados de esas sucursales con sus HorasLibro del mes ──
    const empleados = await Empleado.findAll({
      where: { id_sucursal: { [Op.in]: idsSucursales } },
      attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "apodo", "id_sucursal"],
      include: [
        {
          model: Sucursal,
          attributes: ["nombre"],
          include: [{ model: Color, attributes: ["codigo_css"] }]
        },
        {
          model: HorasLibro,
          attributes: ["fecha", "hora_entrada", "hora_salida", "total_hora"],
          where: {
            fecha: { [Op.between]: [fechaInicio, fechaFin] }
          },
          required: false  // LEFT JOIN → aparece aunque no tenga registros ese mes
        }
      ],
      order: [
        ["id_sucursal", "ASC"],
        ["ap_paterno",  "ASC"],
        ["nombre",      "ASC"],
        [HorasLibro, "fecha", "ASC"]
      ]
    });

    // ── 4. Agrupar por sucursal ──
    const mapaSucursal = {};

    empleados.forEach(emp => {
      const plain = emp.get({ plain: true });
      const idS   = plain.id_sucursal;

      if (!mapaSucursal[idS]) {
        mapaSucursal[idS] = {
          id_sucursal:      idS,
          nombre_sucursal:  plain.Sucursal?.nombre ?? null,
          codigo_css:       plain.Sucursal?.Color?.codigo_css ?? null,
          empleados:        []
        };
      }

      mapaSucursal[idS].empleados.push({
        id_empleado:  plain.id_empleado,
        nombre:       plain.nombre,
        ap_paterno:   plain.ap_paterno,
        ap_materno:   plain.ap_materno ?? null,
        apodo:        plain.apodo ?? null,
        horas_libro:  plain.HorasLibros.map(h => ({
          fecha:        h.fecha,
          hora_entrada: h.hora_entrada,
          hora_salida:  h.hora_salida,
          total_hora:   h.total_hora
        }))
      });
    });

    return Object.values(mapaSucursal);
  }
}