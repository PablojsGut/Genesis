import Horario from "../models/Horario.js";

const calcularTotalHora = (hora_entrada, hora_salida) => {
  const [hE, mE] = hora_entrada.split(":").map(Number);
  const [hS, mS] = hora_salida.split(":").map(Number);
  const totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin <= 0) throw new Error("La hora de salida debe ser posterior a la hora de entrada");
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
};

export default class HorarioService {
  constructor() {}

  async getHorariosPorFiltro({ id_sucursal, fecha }) {
    if (!id_sucursal || !fecha) {
      throw new Error("id_sucursal y fecha son requeridos");
    }

    const horarios = await Horario.findAll({
      attributes: [
        "id_empleado",
        "id_funcion",
        "n_personal",
        "hora_entrada",
        "hora_salida",
        "total_hora",
        "id_tipo_turno"
      ],
      where: { id_sucursal, fecha },
      order: [["id_tipo_turno", "ASC"], ["n_personal", "ASC"]]
    });

    // Agrupar por id_tipo_turno
    const agrupado = {};
    horarios.forEach(h => {
      const plain = h.get({ plain: true });
      const key = plain.id_tipo_turno;

      if (!agrupado[key]) {
        agrupado[key] = {
          id_tipo_turno: key,
          horarios: []
        };
      }

      agrupado[key].horarios.push({
        id_empleado:  plain.id_empleado,
        id_funcion:   plain.id_funcion,
        n_personal:   plain.n_personal,
        hora_entrada: plain.hora_entrada,
        hora_salida:  plain.hora_salida,
        total_hora:   plain.total_hora
      });
    });

    return Object.values(agrupado); // array en vez de objeto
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
}
