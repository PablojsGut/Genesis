// services/horas_libro.service.js
import { Op } from "sequelize";
import HorasLibro from "../models/HorasLibro.js";
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";
import Horario from "../models/Horario.js";

// ── Helper: calcula total_hora (maneja turno nocturno) ──
const calcularTotalHora = (hora_entrada, hora_salida) => {
  const [hE, mE] = hora_entrada.split(":").map(Number);
  const [hS, mS] = hora_salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin <= 0) totalMin += 1440;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
};


export default class HorasLibroService {
  constructor() {}

  // ===============================
  // 📋 Get horas libro por cuenta y mes
  // ===============================
  async getHorasLibroPorCuentaMes(id_cuenta, mes_inicio, anio_inicio, mes_fin, anio_fin) {
    if (!id_cuenta || !mes_inicio || !anio_inicio || !mes_fin || !anio_fin) {
      throw new Error("id_cuenta, mes_inicio, anio_inicio, mes_fin y anio_fin son requeridos");
    }

    const detalles = await DetalleCuentaSucursal.findAll({
      where: { id_cuenta },
      attributes: ["id_sucursal"]
    });

    if (!detalles.length) throw new Error("La cuenta no tiene sucursales asignadas");

    const idsSucursales = detalles.map(d => d.id_sucursal);

    const fechaInicio = `${anio_inicio}-${String(mes_inicio).padStart(2, "0")}-01`;
    const fechaFin    = new Date(anio_fin, mes_fin, 0).toISOString().split("T")[0];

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
          where: { fecha: { [Op.between]: [fechaInicio, fechaFin] } },
          required: false
        },
        {
          // 👇 Jornada más reciente del empleado
          model: DetalleJornada,
          attributes: ["id_jornada", "registro"],
          include: [
            {
              model: TipoJornada,
              attributes: ["jornada", "cant_horas"],
            }
          ],
          separate: true,              // necesario para ORDER BY en hasMany
          order: [["registro", "DESC"]]
        },
        {
          // 👇 Horario planificado (lo que DEBERÍA hacer ese día)
          model: Horario,
          attributes: ["fecha", "id_sucursal", "hora_entrada", "hora_salida", "total_hora"],
          where: { fecha: { [Op.between]: [fechaInicio, fechaFin] } },
          required: false,
          separate: true,              // evita producto cartesiano con HorasLibros
          order: [["fecha", "ASC"]]
        }
      ],
      order: [
        ["id_sucursal", "ASC"],
        ["ap_paterno",  "ASC"],
        ["nombre",      "ASC"],
        [HorasLibro, "fecha", "ASC"]
      ]
    });

    const mapaSucursal = {};

    empleados.forEach(emp => {
      const plain = emp.get({ plain: true });
      const idS   = plain.id_sucursal;

      if (!mapaSucursal[idS]) {
        mapaSucursal[idS] = {
          id_sucursal:     idS,
          nombre_sucursal: plain.Sucursal?.nombre ?? null,
          codigo_css:      plain.Sucursal?.Color?.codigo_css ?? null,
          empleados:       []
        };
      }

      // 🔹 Tomar la jornada con el registro más reciente (primer elemento tras ORDER DESC)
      const jornadaReciente = (plain.DetalleJornadas ?? [])[0] ?? null;

      mapaSucursal[idS].empleados.push({
        id_empleado:  plain.id_empleado,
        nombre:       plain.nombre,
        ap_paterno:   plain.ap_paterno,
        ap_materno:   plain.ap_materno ?? null,
        apodo:        plain.apodo ?? null,
        jornada:      jornadaReciente?.TipoJornada?.jornada ?? null,    // 👈
        cant_horas:   jornadaReciente?.TipoJornada?.cant_horas ?? null, // 👈
        horas_libro:  plain.HorasLibros.map(h => ({
          fecha:        h.fecha,
          hora_entrada: h.hora_entrada,
          hora_salida:  h.hora_salida,
          total_hora:   h.total_hora
        })),
        horarios:     (plain.Horarios ?? []).map(h => ({
          fecha:        h.fecha,
          id_sucursal:  h.id_sucursal,
          hora_entrada: h.hora_entrada,
          hora_salida:  h.hora_salida,
          total_hora:   h.total_hora
        }))
      });
    });

    return Object.values(mapaSucursal);
  }

  // ── Crear ──
  async createHorasLibro({ id_empleado, fecha, hora_entrada, hora_salida }) {
    if (!id_empleado || !fecha || !hora_entrada || !hora_salida) {
      throw new Error("id_empleado, fecha, hora_entrada y hora_salida son requeridos");
    }

    const existente = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (existente) throw new Error("Ya existe un registro para este empleado en esta fecha");

    const total_hora = calcularTotalHora(hora_entrada, hora_salida);

    return await HorasLibro.create({ id_empleado, fecha, hora_entrada, hora_salida, total_hora });
  }

  // ── Actualizar ──
  async updateHorasLibro({ id_empleado, fecha }, { hora_entrada, hora_salida }) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const registro = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (!registro) throw new Error("Registro no encontrado");

    const nuevaEntrada = hora_entrada ?? registro.hora_entrada;
    const nuevaSalida  = hora_salida  ?? registro.hora_salida;
    const total_hora   = calcularTotalHora(nuevaEntrada, nuevaSalida);

    return await registro.update({ hora_entrada: nuevaEntrada, hora_salida: nuevaSalida, total_hora });
  }

  // ── Eliminar ──
  async deleteHorasLibro({ id_empleado, fecha }) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const registro = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (!registro) throw new Error("Registro no encontrado");

    await registro.destroy();
    return { message: "Registro eliminado correctamente" };
  }
}