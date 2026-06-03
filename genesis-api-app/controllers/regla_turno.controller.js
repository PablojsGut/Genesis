import ReglaTurnoService from "../services/regla_turno.service.js";

const service = new ReglaTurnoService();

export const crearRegla = async (req, res) => {
  try {
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const { id_sucursal, id_tipo_turno, nombre, hora_entrada, hora_salida, dias } = req.body;
    const data = await service.crearRegla(
      { id_sucursal, id_tipo_turno, nombre, hora_entrada, hora_salida, dias },
      id_local, id_cuenta
    );
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateRegla = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const { nombre, hora_entrada, hora_salida, dias } = req.body;
    const data = await service.updateRegla(
      id, { nombre, hora_entrada, hora_salida, dias }, id_local, id_cuenta
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteRegla = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const data = await service.deleteRegla(id, id_local, id_cuenta);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getBySucursal = async (req, res) => {
  try {
    const { id_sucursal } = req.params;
    const id_local = req.user.local;
    const data = await service.getBySucursal(id_sucursal, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};