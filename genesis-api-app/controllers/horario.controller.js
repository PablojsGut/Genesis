import HorarioService from "../services/horario.service.js";
const service = new HorarioService();

// 📋 GET /horario?id_sucursal=&fecha=&id_tipo_turno=
export const getHorariosPorFiltro = async (req, res) => {
  try {
    const { id_sucursal, fecha } = req.query;
    const id_local = req.user.local; // 👈
    const data = await service.getHorariosPorFiltro({
      id_sucursal: Number(id_sucursal),
      fecha,
      id_local: Number(id_local)
    });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ➕ POST /horario
export const createHorario = async (req, res) => {
  try {
    const data = await service.createHorario(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✏️ PUT /horario
export const updateHorario = async (req, res) => {
  try {
    const { id_empleado, id_sucursal, fecha, ...cambios } = req.body;
    const data = await service.updateHorario(
      { id_empleado, id_sucursal, fecha },
      cambios
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 🗑️ DELETE /horario
export const deleteHorario = async (req, res) => {
  try {
    const { id_empleado, id_sucursal, fecha } = req.body;
    const data = await service.deleteHorario({ id_empleado, id_sucursal, fecha });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getHorariosSemana = async (req, res) => {
  try {
    const { fecha_inicio, fecha_fin } = req.query;
    const id_local = req.user.local; // 👈 viene del token

    const data = await service.getHorariosSemana(fecha_inicio, fecha_fin, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getHorariosEmpleadoFecha = async (req, res) => {
  try {
    const { id_empleado, fecha } = req.query;
    const data = await service.getHorariosEmpleadoFecha(
      Number(id_empleado),
      fecha
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📏 GET /horario/reglas-laborales  → flags del rubro del local (token)
export const getReglasLaborales = async (req, res) => {
  try {
    const id_local = req.user.local; // 👈 viene del token
    const data = await service.getReglasLaboralesLocal(Number(id_local));
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📅 GET /horario/domingos-mes-empleado?id_empleado=&anio=&mes=
export const getDomingosMesEmpleado = async (req, res) => {
  try {
    const { id_empleado, anio, mes } = req.query;
    const data = await service.getDomingosMesEmpleado(
      Number(id_empleado),
      Number(anio),
      Number(mes)
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};