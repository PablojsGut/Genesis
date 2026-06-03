import { Op } from "sequelize";
import ReglaTurno from "../models/ReglaTurno.js";
import DetalleDia from "../models/DetalleDia.js";
import DiaSemana from "../models/DiaSemana.js";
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
    if (!sucursal)  throw new Error("La sucursal no pertenece a tu local");
    if (!tipoTurno) throw new Error("El tipo de turno no pertenece a tu local");
  }

  _validarCamposRegla({ nombre, hora_entrada, hora_salida }) {
    if (!nombre || nombre.trim().length === 0 || nombre.length > 20)
      throw new Error("Nombre obligatorio (máx 20 caracteres)");
    if (!HORA_REGEX.test(hora_entrada))
      throw new Error("hora_entrada inválida (HH:MM)");
    if (!HORA_REGEX.test(hora_salida))
      throw new Error("hora_salida inválida (HH:MM)");
    if (hora_entrada === hora_salida)
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");
  }

  _validarDias(dias) {
    if (!Array.isArray(dias) || dias.length === 0)
      throw new Error("Debes enviar al menos un día");
    const unicos = [...new Set(dias.map(Number))];
    if (unicos.some((n) => ![1, 2, 3, 4, 5, 6, 7].includes(n)))
      throw new Error("Cada día debe ser un entero entre 1 y 7");
    if (unicos.length !== dias.length)
      throw new Error("Los días no pueden repetirse dentro de la misma regla");
    return unicos;
  }

  /**
   * Verifica que el nombre no esté repetido en otra regla del mismo
   * (id_tipo_turno, id_sucursal). Excluye opcionalmente la regla en edición.
   */
  async _validarNombreUnico(nombre, id_tipo_turno, id_sucursal, excluirIdRegla = null) {
    const where = { nombre: nombre.trim(), id_tipo_turno, id_sucursal };
    if (excluirIdRegla) where.id_regla = { [Op.ne]: excluirIdRegla };

    const existe = await ReglaTurno.findOne({ where });
    if (existe)
      throw new Error("Ya existe una regla con ese nombre en este tipo de turno");
  }

  /**
   * Verifica que ninguno de los `dias` ya exista en otra ReglaTurno del
   * mismo (id_tipo_turno, id_sucursal). Excluye la regla en edición.
   */
  async _validarDiasSinConflicto(id_tipo_turno, id_sucursal, dias, excluirIdRegla = null) {
    const whereRegla = { id_tipo_turno, id_sucursal };
    if (excluirIdRegla) whereRegla.id_regla = { [Op.ne]: excluirIdRegla };

    const conflictos = await DetalleDia.findAll({
      where: { num: { [Op.in]: dias } },
      include: [
        { model: DiaSemana, attributes: ["abreviatura"] },
        {
          model: ReglaTurno,
          where: whereRegla,
          attributes: ["id_regla"],
          required: true,
        },
      ],
    });

    if (conflictos.length > 0) {
      const abrevs = [
        ...new Set(conflictos.map((d) => d.DiaSemana?.abreviatura || d.num)),
      ].join(", ");
      throw new Error(
        `Los días [${abrevs}] ya están asignados a otra regla de este tipo de turno`
      );
    }
  }

  async crearRegla({ id_sucursal, id_tipo_turno, nombre, hora_entrada, hora_salida, dias }, id_local, id_cuenta) {
    if (!id_sucursal || !id_tipo_turno)
      throw new Error("id_sucursal e id_tipo_turno son obligatorios");

    this._validarCamposRegla({ nombre, hora_entrada, hora_salida });
    const diasUnicos = this._validarDias(dias);

    await this._validarPertenencia(id_sucursal, id_tipo_turno, id_local);
    await this._validarNombreUnico(nombre, id_tipo_turno, id_sucursal);
    await this._validarDiasSinConflicto(id_tipo_turno, id_sucursal, diasUnicos);

    const t = await sequelize.transaction();
    try {
      const regla = await ReglaTurno.create(
        { id_sucursal, id_tipo_turno, nombre: nombre.trim(), hora_entrada, hora_salida },
        { transaction: t }
      );

      await DetalleDia.bulkCreate(
        diasUnicos.map((num) => ({ num, id_regla: regla.id_regla })),
        { transaction: t }
      );

      await this._registrarAuditoria(
        {
          accion: "INSERT",
          id_regla: regla.id_regla,
          id_cuenta,
          datos_nuevos: { ...regla.toJSON(), dias: diasUnicos },
        },
        t
      );

      await t.commit();
      return regla;
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async updateRegla(id_regla, { nombre, hora_entrada, hora_salida, dias }, id_local, id_cuenta) {
    const regla = await ReglaTurno.findByPk(id_regla, {
      include: [
        { model: Sucursal,   attributes: ["id_local"] },
        { model: DetalleDia, attributes: ["num"] },
      ],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local)
      throw new Error("Esta regla no pertenece a tu local");

    const cambiosCabecera = {};
    if (nombre !== undefined) {
      if (!nombre || nombre.trim().length === 0 || nombre.length > 20)
        throw new Error("Nombre obligatorio (máx 20 caracteres)");
      await this._validarNombreUnico(nombre, regla.id_tipo_turno, regla.id_sucursal, id_regla);
      cambiosCabecera.nombre = nombre.trim();
    }
    if (hora_entrada !== undefined) {
      if (!HORA_REGEX.test(hora_entrada)) throw new Error("hora_entrada inválida (HH:MM)");
      cambiosCabecera.hora_entrada = hora_entrada;
    }
    if (hora_salida !== undefined) {
      if (!HORA_REGEX.test(hora_salida)) throw new Error("hora_salida inválida (HH:MM)");
      cambiosCabecera.hora_salida = hora_salida;
    }

    const entradaFinal = cambiosCabecera.hora_entrada ?? regla.hora_entrada;
    const salidaFinal  = cambiosCabecera.hora_salida  ?? regla.hora_salida;
    if (entradaFinal === salidaFinal)
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");

    let diasAgregar = [];
    let diasEliminar = [];
    let diasUnicosNuevos = null;

    if (dias !== undefined) {
      diasUnicosNuevos = this._validarDias(dias);
      await this._validarDiasSinConflicto(
        regla.id_tipo_turno, regla.id_sucursal, diasUnicosNuevos, id_regla
      );

      const diasActuales = (regla.DetalleDia || []).map((d) => d.num);
      diasAgregar  = diasUnicosNuevos.filter((n) => !diasActuales.includes(n));
      diasEliminar = diasActuales.filter((n) => !diasUnicosNuevos.includes(n));
    }

    if (Object.keys(cambiosCabecera).length === 0 && dias === undefined)
      throw new Error("No hay datos para actualizar");

    const datos_anteriores = {};
    Object.keys(cambiosCabecera).forEach((k) => { datos_anteriores[k] = regla[k]; });
    if (dias !== undefined)
      datos_anteriores.dias = (regla.DetalleDia || []).map((d) => d.num);

    const datos_nuevos = { ...cambiosCabecera };
    if (dias !== undefined) datos_nuevos.dias = diasUnicosNuevos;

    const t = await sequelize.transaction();
    try {
      if (Object.keys(cambiosCabecera).length > 0)
        await regla.update(cambiosCabecera, { transaction: t });

      if (diasEliminar.length > 0)
        await DetalleDia.destroy({
          where: { id_regla, num: { [Op.in]: diasEliminar } },
          transaction: t,
        });

      if (diasAgregar.length > 0)
        await DetalleDia.bulkCreate(
          diasAgregar.map((num) => ({ num, id_regla })),
          { transaction: t }
        );

      await this._registrarAuditoria(
        { accion: "UPDATE", id_regla, id_cuenta, datos_anteriores, datos_nuevos },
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
      include: [
        { model: Sucursal,   attributes: ["id_local"] },
        { model: DetalleDia, attributes: ["num"] },
      ],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local)
      throw new Error("Esta regla no pertenece a tu local");

    const snapshot = {
      ...regla.toJSON(),
      dias: (regla.DetalleDia || []).map((d) => d.num),
    };
    delete snapshot.Sucursal;
    delete snapshot.DetalleDia;

    const t = await sequelize.transaction();
    try {
      await DetalleDia.destroy({ where: { id_regla }, transaction: t });
      await regla.destroy({ transaction: t });

      await this._registrarAuditoria(
        { accion: "DELETE", id_regla, id_cuenta, datos_anteriores: snapshot },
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
          order: [["nombre", "ASC"]],
          include: [
            {
              model: DetalleDia,
              attributes: ["num"],
              separate: true,
              order: [["num", "ASC"]],
              include: [
                { model: DiaSemana, attributes: ["dia", "abreviatura"] },
              ],
            },
          ],
        },
      ],
      order: [["id_tipo_turno", "ASC"]],
    });
  }
}