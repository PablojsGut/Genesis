import { Op } from "sequelize";
import Horario from "../models/Horario.js";
import Color from "../models/Color.js";
import Funcion from "../models/Funcion.js";
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import TipoTurno from "../models/TipoTurno.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";

const calcularTotalHora = (hora_entrada, hora_salida) => {
  const [hE, mE] = hora_entrada.split(":").map(Number);
  const [hS, mS] = hora_salida.split(":").map(Number);

  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);

  // 👈 Turno nocturno: salida al día siguiente
  if (totalMin <= 0) totalMin += 1440; // +24 horas

  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
};

export default class HorarioService {
  constructor() {}

  async getHorariosPorFiltro({ id_sucursal, fecha, id_local }) {
    if (!id_sucursal || !fecha || !id_local) {
      throw new Error("id_sucursal, fecha e id_local son requeridos");
    }

    // ── 1. Todos los tipos de turno del local ──
    const tipos = await TipoTurno.findAll({
      where: { id_local },
      attributes: ["id_tipo_turno", "tipo_turno"],
      order: [["id_tipo_turno", "ASC"]]
    });

    // ── 2. Horarios del día ──
    const horarios = await Horario.findAll({
      attributes: [
        "id_empleado", "id_funcion", "n_personal",
        "hora_entrada", "hora_salida", "total_hora", "id_tipo_turno"
      ],
      where: { id_sucursal, fecha },
      order: [["id_tipo_turno", "ASC"], ["n_personal", "ASC"]]
    });

    // ── 3. Inicializar mapa con TODOS los tipos ──
    const agrupado = {};
    tipos.forEach(t => {
      const plain = t.get({ plain: true });
      agrupado[plain.id_tipo_turno] = {
        id_tipo_turno: plain.id_tipo_turno,
        tipo_turno:    plain.tipo_turno,
        horarios:      []
      };
    });

    // ── 4. Rellenar con horarios ──
    horarios.forEach(h => {
      const plain = h.get({ plain: true });
      const key = plain.id_tipo_turno;

      if (!agrupado[key]) return;

      agrupado[key].horarios.push({
        id_empleado:  plain.id_empleado,
        id_funcion:   plain.id_funcion,
        n_personal:   plain.n_personal,
        hora_entrada: plain.hora_entrada,
        hora_salida:  plain.hora_salida,
        total_hora:   plain.total_hora
      });
    });

    return Object.values(agrupado);
  }

  async createHorario({ id_empleado, id_sucursal, fecha, n_personal, hora_entrada, hora_salida, id_tipo_turno, id_funcion }) {
    if (!id_empleado || !id_sucursal || !fecha || !n_personal || !hora_entrada || !hora_salida || !id_tipo_turno || !id_funcion) {
      throw new Error("Todos los campos son requeridos");
    }

    const total_hora = calcularTotalHora(hora_entrada, hora_salida);

    return await Horario.create({
      id_empleado,
      id_sucursal,
      fecha,
      n_personal,
      hora_entrada,
      hora_salida,
      total_hora,
      id_tipo_turno,
      id_funcion
    });
  }

  async updateHorario({ id_empleado, id_sucursal, fecha }, { hora_entrada, hora_salida, id_funcion, id_empleado: nuevo_id_empleado }) {

    const horario = await Horario.findOne({
      where: { id_empleado, id_sucursal, fecha }
    });

    if (!horario) throw new Error("Horario no encontrado");

    const nuevaEntrada = hora_entrada ?? horario.hora_entrada;
    const nuevaSalida  = hora_salida  ?? horario.hora_salida;
    const total_hora   = calcularTotalHora(nuevaEntrada, nuevaSalida);

    return await horario.update({
      ...(nuevo_id_empleado && { id_empleado: nuevo_id_empleado }),
      ...(id_funcion         && { id_funcion }),
      hora_entrada: nuevaEntrada,
      hora_salida:  nuevaSalida,
      total_hora
    });
  }

  async deleteHorario({ id_empleado, id_sucursal, fecha }) {
    const horario = await Horario.findOne({
      where: { id_empleado, id_sucursal, fecha }
    });

    if (!horario) throw new Error("Horario no encontrado");

    await horario.destroy();
    return { message: "Horario eliminado correctamente" };
  }

  async getHorariosSemana(fecha_inicio, fecha_fin, id_local) {
    if (!fecha_inicio || !fecha_fin || !id_local) {
      throw new Error("fecha_inicio, fecha_fin e id_local son requeridas");
    }

    // ── 1. Obtener TODAS las sucursales del local ──
    const sucursales = await Sucursal.findAll({
      where: { id_local },
      attributes: ["id_sucursal", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]]
    });

    // ── 2. Obtener horarios del rango ──
    const horarios = await Horario.findAll({
      where: {
        fecha: { [Op.between]: [fecha_inicio, fecha_fin] }
      },
      include: [
        {
          model: Empleado,
          attributes: ["id_empleado", "nombre", "ap_paterno", "apodo", "id_sucursal"],
          include: [
            {
              model: Sucursal,
              as: "Sucursal",
              attributes: ["id_sucursal", "nombre"]
            }
          ]
        },
        {
          model: Sucursal,
          attributes: ["id_sucursal"],
          where: { id_local },
        },
        {
          model: Funcion,
          attributes: ["id_funcion", "nombre"],
          include: [{ model: Color, attributes: ["codigo_css"] }]
        }
      ],
      order: [
        ["id_sucursal", "ASC"],
        ["fecha", "ASC"],
        ["n_personal", "ASC"]
      ]
    });

    // ── 3. Jornada vigente de cada empleado involucrado ──
    // Referencia: fin de la semana (fecha_fin). La jornada que aplica es la
    // del DetalleJornada con registro más reciente que sea <= fecha_fin.
    const idsEmpleados = [
      ...new Set(horarios.map(h => h.get({ plain: true }).Empleado.id_empleado))
    ];

    const mapaJornada = {}; // id_empleado → { jornada, cant_horas }

    if (idsEmpleados.length > 0) {
      const detalles = await DetalleJornada.findAll({
        where: {
          id_empleado: { [Op.in]: idsEmpleados },
          registro: { [Op.lte]: fecha_fin }   // 👈 vigente al cierre de la semana
        },
        attributes: ["id_empleado", "registro"],
        include: [
          {
            model: TipoJornada,
            attributes: ["jornada", "cant_horas"]
          }
        ],
        order: [
          ["id_empleado", "ASC"],
          ["registro", "DESC"]   // 👈 el más reciente primero
        ]
      });

      // Como viene ordenado por registro DESC, el primero de cada empleado
      // es su jornada vigente. Ignoramos el resto.
      detalles.forEach(d => {
        const plain = d.get({ plain: true });
        if (mapaJornada[plain.id_empleado]) return; // ya tenemos la vigente
        mapaJornada[plain.id_empleado] = {
          jornada:    plain.TipoJornada?.jornada ?? null,
          cant_horas: plain.TipoJornada?.cant_horas ?? null
        };
      });
    }

    // ── 4. Inicializar mapa con TODAS las sucursales ──
    const mapaS = {};
    sucursales.forEach(suc => {
      const plain = suc.get({ plain: true });
      mapaS[plain.id_sucursal] = {
        id_sucursal: plain.id_sucursal,
        nombre:      plain.nombre,
        codigo_css:  plain.Color?.codigo_css ?? null,
        horarios:    {}
      };
    });

    // ── 5. Rellenar con horarios ──
    horarios.forEach(h => {
      const plain = h.get({ plain: true });
      const idS   = plain.id_sucursal;
      const fecha = plain.fecha;

      if (!mapaS[idS]) return;

      if (!mapaS[idS].horarios[fecha]) {
        mapaS[idS].horarios[fecha] = [];
      }

      const jornadaEmp = mapaJornada[plain.Empleado.id_empleado] ?? { jornada: null, cant_horas: null };

      mapaS[idS].horarios[fecha].push({
        id_empleado:       plain.Empleado.id_empleado,
        nombre:            `${plain.Empleado.nombre} ${plain.Empleado.ap_paterno.charAt(0)}.`,
        apodo:             plain.Empleado.apodo ?? null,
        id_sucursal_base:  plain.Empleado.Sucursal?.id_sucursal ?? null,
        nombre_sucursal_base: plain.Empleado.Sucursal?.nombre ?? null,
        hora_entrada:      plain.hora_entrada,
        hora_salida:       plain.hora_salida,
        total_hora:        plain.total_hora,
        jornada:           jornadaEmp.jornada,        // 👈 nombre de la jornada vigente
        cant_horas:        jornadaEmp.cant_horas,     // 👈 null si es "por hora"
        Funcion: {
          id_funcion:     plain.Funcion.id_funcion,
          nombre_funcion: plain.Funcion.nombre,
          codigo_css:     plain.Funcion.Color?.codigo_css ?? null
        }
      });
    });

    // ── 6. Convertir a array ──
    return Object.values(mapaS).map(suc => ({
      id_sucursal: suc.id_sucursal,
      nombre:      suc.nombre,
      codigo_css:  suc.codigo_css,
      horarios: Object.entries(suc.horarios).map(([dia, empleados]) => ({
        dia,
        empleados
      }))
    }));
  }

  async getHorariosEmpleadoFecha(id_empleado, fecha) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const where = { id_empleado, fecha };

    const horarios = await Horario.findAll({
      attributes: ["hora_entrada", "hora_salida", "id_sucursal"],
      where,
      include: [
        {
          model: Sucursal,
          attributes: ["nombre"]
        }
      ]
    });

    return horarios.map(h => {
      const plain = h.get({ plain: true });
      return {
        id_sucursal:     plain.id_sucursal,
        nombre_sucursal: plain.Sucursal?.nombre ?? null,
        hora_entrada:    plain.hora_entrada,
        hora_salida:     plain.hora_salida
      };
    });
  }
}
