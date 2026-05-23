import { sequelize } from "../config/database.js";
import { QueryTypes } from "sequelize";
import Sucursal from "../models/Sucursal.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import dayjs from "dayjs";

export default class DashboardService {

  async _getSucursalesAccesibles(id_cuenta, id_local, rol) {
    if (Number(rol) === 1) {
      return await Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
      });
    }
    return await Sucursal.findAll({
      attributes: ["id_sucursal", "nombre"],
      include: [{
        model: DetalleCuentaSucursal,
        attributes: [],
        where: { id_cuenta },
        required: true,
      }],
    });
  }

  _rango(mesesAtras = 3) {
    return {
      inicio: dayjs().startOf("month").subtract(mesesAtras, "month").format("YYYY-MM-DD"),
      fin: dayjs().endOf("month").format("YYYY-MM-DD"),
    };
  }

  _agruparTop(rows, limite, construir) {
    const mapa = new Map();
    for (const r of rows) {
      const key = `${r.id_sucursal}-${r.anio}-${r.mes}`;
      if (!mapa.has(key)) {
        mapa.set(key, {
          id_sucursal: r.id_sucursal,
          sucursal: r.sucursal,
          anio: Number(r.anio),
          mes: Number(r.mes),
          top: [],
        });
      }
      const g = mapa.get(key);
      if (g.top.length < limite) g.top.push(construir(r));
    }
    return Array.from(mapa.values());
  }

  // 1. Top 5 con más atraso (entrada/salida separados) por sucursal y mes
  async topAtrasoEmpleados(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             e.id_empleado, CONCAT(e.nombre,' ',e.ap_paterno) AS empleado,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Empleado e ON e.id_empleado = nh.id_empleado
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes, e.id_empleado
      HAVING (SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)
            + SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)) > 0
      ORDER BY nh.id_sucursal, anio, mes,
               (SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)
              + SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)) DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return this._agruparTop(rows, 5, (r) => ({
      id_empleado: r.id_empleado,
      empleado: r.empleado,
      min_entrada: Math.round(Number(r.seg_entrada) / 60),
      min_salida: Math.round(Number(r.seg_salida) / 60),
      min_total: Math.round((Number(r.seg_entrada) + Number(r.seg_salida)) / 60),
    }));
  }

  // Total de atraso por sucursal y mes (entrada/salida separados)
  async totalAtrasoPorSucursal(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      min_entrada: Math.round(Number(r.seg_entrada) / 60),
      min_salida: Math.round(Number(r.seg_salida) / 60),
      min_total: Math.round((Number(r.seg_entrada) + Number(r.seg_salida)) / 60),
    }));
  }

  // Turnos repetidos por día de semana (mes actual)
  async turnosRepetidos(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(0);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             WEEKDAY(h.fecha)+1 AS dia_semana,
             TIME_FORMAT(h.hora_entrada,'%H:%i') AS entrada,
             TIME_FORMAT(h.hora_salida,'%H:%i') AS salida,
             COUNT(*) AS cantidad
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
      GROUP BY h.id_sucursal, dia_semana, entrada, salida
      ORDER BY h.id_sucursal, dia_semana, cantidad DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      dia_semana: Number(r.dia_semana),
      entrada: r.entrada,
      salida: r.salida,
      cantidad: Number(r.cantidad),
    }));
  }

  // IDEA 1. Ausentismo: turno en Horario sin marca de huellero NI registro en libro
  async ausentismo(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             YEAR(h.fecha) AS anio, MONTH(h.fecha) AS mes,
             COUNT(*) AS ausencias
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
        AND NOT EXISTS (
          SELECT 1 FROM RegistroHuellero rh
          JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
          WHERE rh.fecha = h.fecha
            AND nh.id_empleado = h.id_empleado
            AND nh.id_sucursal = h.id_sucursal
        )
        AND NOT EXISTS (
          SELECT 1 FROM HorasLibro hl
          WHERE hl.fecha = h.fecha
            AND hl.id_empleado = h.id_empleado
        )
      GROUP BY h.id_sucursal, anio, mes
      ORDER BY h.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      ausencias: Number(r.ausencias),
    }));
  }

  // IDEA 2. Marcas sin horario (tipo = 'SIN_HORARIO')
  async marcasSinHorario(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             COUNT(*) AS marcas
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo = 'SIN_HORARIO'
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      marcas: Number(r.marcas),
    }));
  }

  // IDEA 3. Cumplimiento de puntualidad (% marcas sin atraso) por sucursal/mes
  async puntualidad(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             COUNT(*) AS total_marcas,
             SUM(CASE WHEN TIME_TO_SEC(rh.retraso)=0 THEN 1 ELSE 0 END) AS puntuales,
             SUM(CASE WHEN TIME_TO_SEC(rh.retraso)>0 THEN 1 ELSE 0 END) AS con_atraso
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => {
      const total = Number(r.total_marcas);
      const puntuales = Number(r.puntuales);
      return {
        id_sucursal: r.id_sucursal,
        sucursal: r.sucursal,
        anio: Number(r.anio),
        mes: Number(r.mes),
        total_marcas: total,
        puntuales,
        con_atraso: Number(r.con_atraso),
        pct_puntualidad: total > 0 ? Math.round((puntuales / total) * 1000) / 10 : 0,
      };
    });
  }

  // IDEA 6. Carga horaria por función (mes actual)
  async cargaPorFuncion(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(0);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             f.id_funcion, f.nombre AS funcion,
             SUM(TIME_TO_SEC(h.total_hora)) AS total_seg,
             COUNT(*) AS turnos
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      JOIN Funcion f ON f.id_funcion = h.id_funcion
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
      GROUP BY h.id_sucursal, f.id_funcion
      ORDER BY h.id_sucursal, total_seg DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      id_funcion: r.id_funcion,
      funcion: r.funcion,
      total_horas: Math.round((Number(r.total_seg) / 3600) * 10) / 10,
      turnos: Number(r.turnos),
    }));
  }

  // IDEA 7. Top 5 más puntuales (menor atraso) por sucursal/mes
  async topPuntuales(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             e.id_empleado, CONCAT(e.nombre,' ',e.ap_paterno) AS empleado,
             SUM(TIME_TO_SEC(rh.retraso)) AS total_seg,
             COUNT(*) AS marcas
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Empleado e ON e.id_empleado = nh.id_empleado
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes, e.id_empleado
      ORDER BY nh.id_sucursal, anio, mes, total_seg ASC, marcas DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return this._agruparTop(rows, 5, (r) => ({
      id_empleado: r.id_empleado,
      empleado: r.empleado,
      min_atraso: Math.round(Number(r.total_seg) / 60),
      marcas: Number(r.marcas),
    }));
  }

  // IDEA 8. Comparativa entre sucursales: atraso promedio por marca (4 meses)
  async comparativaSucursales(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN 1 ELSE 0 END) AS marcas_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN 1 ELSE 0 END) AS marcas_salida,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    const data = rows.map(r => {
      const mE = Number(r.marcas_entrada);
      const mS = Number(r.marcas_salida);
      const segE = Number(r.seg_entrada);
      const segS = Number(r.seg_salida);
      return {
        id_sucursal: r.id_sucursal,
        sucursal: r.sucursal,
        prom_min_entrada: mE > 0 ? Math.round((segE / mE / 60) * 10) / 10 : 0,
        prom_min_salida: mS > 0 ? Math.round((segS / mS / 60) * 10) / 10 : 0,
      };
    });
    return data.sort(
      (a, b) =>
        (a.prom_min_entrada + a.prom_min_salida) -
        (b.prom_min_entrada + b.prom_min_salida)
    );
  }

  async getDashboard(id_cuenta, id_local, rol) {
    const sucursales = await this._getSucursalesAccesibles(id_cuenta, id_local, rol);
    const ids = sucursales.map(s => s.id_sucursal);

    const [
      topAtraso, turnos, totalAtraso,
      ausencias, sinHorario, punt, carga, mejores, comparativa,
    ] = await Promise.all([
      this.topAtrasoEmpleados(ids),
      this.turnosRepetidos(ids),
      this.totalAtrasoPorSucursal(ids),
      this.ausentismo(ids),
      this.marcasSinHorario(ids),
      this.puntualidad(ids),
      this.cargaPorFuncion(ids),
      this.topPuntuales(ids),
      this.comparativaSucursales(ids),
    ]);

    return {
      sucursales,
      top_atraso_empleados: topAtraso,
      total_atraso_sucursal: totalAtraso,
      turnos_repetidos: turnos,
      ausentismo: ausencias,
      marcas_sin_horario: sinHorario,
      puntualidad: punt,
      carga_por_funcion: carga,
      top_puntuales: mejores,
      comparativa_sucursales: comparativa,
    };
  }
}