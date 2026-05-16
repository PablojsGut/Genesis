import ReglaTurno from "../models/ReglaTurno.js";
import TipoTurno from "../models/TipoTurno.js";
import Sucursal from "../models/Sucursal.js";
import AuditoriaCuenta from "../models/AuditoriaCuenta.js";
import { sequelize } from "../config/database.js";

const HORA_REGEX = /^([0-1]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export default class ReglaTurnoService {

  async _registrarAuditoria(
    { accion, id_regla, id_cuenta, datos_anteriores = null, datos_nuevos = null },
    transaction
  ) {
    await AuditoriaCuenta.create(
      {
        tabla: "ReglaTurno",
        accion,
        registro_id: String(id_regla),
        id_cuenta,
        datos_anteriores,
        datos_nuevos,
      },
      { transaction }
    );
  }

  async _validarPertenencia(id_sucursal, id_tipo_turno, id_local) {
    const [sucursal, tipoTurno] = await Promise.all([
      Sucursal.findOne({ where: { id_sucursal, id_local } }),
      TipoTurno.findOne({ where: { id_tipo_turno, id_local } }),
    ]);
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");
    if (!tipoTurno) throw new Error("El tipo de turno no pertenece a tu local");
  }

  _validarRegla({ dia_semana, nombre, hora_entrada, hora_salida }) {
    if (![1, 2, 3, 4, 5, 6, 7].includes(Number(dia_semana))) {
      throw new Error("dia_semana debe ser un entero entre 1 y 7");
    }
    if (!nombre || nombre.trim().length === 0 || nombre.length > 20) {
      throw new Error("Nombre obligatorio (máx 20 caracteres)");
    }
    if (!HORA_REGEX.test(hora_entrada)) throw new Error("hora_entrada inválida (HH:MM)");
    if (!HORA_REGEX.test(hora_salida)) throw new Error("hora_salida inválida (HH:MM)");
    if (hora_entrada === hora_salida) {
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");
    }
  }

  async crearReglas({ id_sucursal, id_tipo_turno, reglas }, id_local, id_cuenta) {
    if (!id_sucursal || !id_tipo_turno) {
      throw new Error("id_sucursal e id_tipo_turno son obligatorios");
    }
    if (!Array.isArray(reglas) || reglas.length === 0) {
      throw new Error("Debes enviar al menos una regla");
    }

    await this._validarPertenencia(id_sucursal, id_tipo_turno, id_local);
    reglas.forEach((r) => this._validarRegla(r));

    const filas = reglas.map((r) => ({
      id_sucursal,
      id_tipo_turno,
      dia_semana: Number(r.dia_semana),
      nombre: r.nombre.trim(),
      hora_entrada: r.hora_entrada,
      hora_salida: r.hora_salida,
    }));

    const t = await sequelize.transaction();
    try {
      const creadas = await ReglaTurno.bulkCreate(filas, { transaction: t });

      // una entrada de auditoría por cada regla creada
      for (const r of creadas) {
        await this._registrarAuditoria(
          {
            accion: "INSERT",
            id_regla: r.id_regla,
            id_cuenta,
            datos_nuevos: r.toJSON(),
          },
          t
        );
      }

      await t.commit();
      return creadas;
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async updateRegla(id_regla, { nombre, hora_entrada, hora_salida }, id_local, id_cuenta) {
    const regla = await ReglaTurno.findByPk(id_regla, {
      include: [{ model: Sucursal, attributes: ["id_local"] }],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local) {
      throw new Error("Esta regla no pertenece a tu local");
    }

    const cambios = {};
    if (nombre !== undefined) {
      if (!nombre || nombre.trim().length === 0 || nombre.length > 20) {
        throw new Error("Nombre obligatorio (máx 20 caracteres)");
      }
      cambios.nombre = nombre.trim();
    }
    if (hora_entrada !== undefined) {
      if (!HORA_REGEX.test(hora_entrada)) throw new Error("hora_entrada inválida (HH:MM)");
      cambios.hora_entrada = hora_entrada;
    }
    if (hora_salida !== undefined) {
      if (!HORA_REGEX.test(hora_salida)) throw new Error("hora_salida inválida (HH:MM)");
      cambios.hora_salida = hora_salida;
    }
    if (Object.keys(cambios).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    const entrada = cambios.hora_entrada ?? regla.hora_entrada;
    const salida = cambios.hora_salida ?? regla.hora_salida;
    if (entrada === salida) {
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");
    }

    // snapshot de los campos que cambiaron
    const datos_anteriores = {};
    Object.keys(cambios).forEach((k) => {
      datos_anteriores[k] = regla[k];
    });

    const t = await sequelize.transaction();
    try {
      await regla.update(cambios, { transaction: t });
      await this._registrarAuditoria(
        {
          accion: "UPDATE",
          id_regla,
          id_cuenta,
          datos_anteriores,
          datos_nuevos: cambios,
        },
        t
      );
      await t.commit();
      return { message: "Regla actualizada correctamente" };
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async deleteRegla(id_regla, id_local, id_cuenta) {
    const regla = await ReglaTurno.findByPk(id_regla, {
      include: [{ model: Sucursal, attributes: ["id_local"] }],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local) {
      throw new Error("Esta regla no pertenece a tu local");
    }

    const snapshot = regla.toJSON();
    delete snapshot.Sucursal;

    const t = await sequelize.transaction();
    try {
      await regla.destroy({ transaction: t });
      await this._registrarAuditoria(
        {
          accion: "DELETE",
          id_regla,
          id_cuenta,
          datos_anteriores: snapshot,
        },
        t
      );
      await t.commit();
      return { message: "Regla eliminada correctamente" };
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async getBySucursal(id_sucursal, id_local) {
    const sucursal = await Sucursal.findOne({ where: { id_sucursal, id_local } });
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");

    return await TipoTurno.findAll({
      where: { id_local },
      attributes: ["id_tipo_turno", "tipo_turno"],
      include: [
        {
          model: ReglaTurno,
          where: { id_sucursal },
          required: false,
          separate: true,
          order: [["dia_semana", "ASC"]],
        },
      ],
      order: [["id_tipo_turno", "ASC"]],
    });
  }
}