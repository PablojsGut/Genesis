import { Op } from "sequelize";
import { sequelize } from "../config/database.js";
import Cobro from "../models/Cobro.js";
import Local from "../models/Local.js";
import TipoPago from "../models/TipoPago.js";

class CobroService {
    /**
     * Calcula el estado de un cobro: 'pagado' | 'vencido' | 'pendiente'.
     */
    static _estadoCobro(cobro) {
        if (cobro.fecha_pago) return "pagado";
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const vence = new Date(cobro.fecha_vence);
        return vence < hoy ? "vencido" : "pendiente";
    }

    /**
     * Cobros impagos del Local (pendientes y vencidos) más el total adeudado.
     */
    static async getPendientes(id_local) {
        const cobros = await Cobro.findAll({
            where: { id_local, fecha_pago: null },
            order: [["anio", "ASC"], ["mes", "ASC"]],
        });

        const items = cobros.map((c) => {
            const plano = c.toJSON();
            plano.estado = this._estadoCobro(c);
            return plano;
        });

        const total_deuda = items.reduce(
            (acc, c) => acc + Number(c.total_cobro),
            0
        );

        return {
            cobros: items,
            cantidad: items.length,
            total_deuda: Number(total_deuda.toFixed(2)),
        };
    }

    /**
     * Historial completo de cobros del Local.
     * Filtros opcionales: anio (number), estado ('pagado' | 'pendiente' | 'vencido').
     */
    static async getHistorial(id_local, { anio, estado } = {}) {
        const where = { id_local };
        if (anio) where.anio = anio;

        const cobros = await Cobro.findAll({
            where,
            order: [["anio", "DESC"], ["mes", "DESC"]],
            include: [{ model: TipoPago, attributes: ["id_tipo_pago", "tipo_pago"] }],
        });

        let items = cobros.map((c) => {
            const plano = c.toJSON();
            plano.estado = this._estadoCobro(c);
            return plano;
        });

        if (estado) items = items.filter((c) => c.estado === estado);

        return items;
    }

    /**
     * Registra el pago de un cobro y, si no quedan vencidos impagos,
     * levanta la suspensión del Local.
     */
    static async pagar(id_cobro, id_local, id_tipo_pago) {
        return await sequelize.transaction(async (t) => {
            const cobro = await Cobro.findOne({
                where: { id_cobro, id_local },
                transaction: t,
                lock: t.LOCK.UPDATE,
            });

            if (!cobro) {
                const err = new Error("Cobro no encontrado");
                err.status = 404;
                throw err;
            }

            if (cobro.fecha_pago) {
                const err = new Error("El cobro ya está pagado");
                err.status = 409;
                throw err;
            }

            const tipoPago = await TipoPago.findByPk(id_tipo_pago, { transaction: t });
            if (!tipoPago) {
                const err = new Error("Tipo de pago no válido");
                err.status = 400;
                throw err;
            }

            await cobro.update(
                { fecha_pago: new Date(), id_tipo_pago },
                { transaction: t }
            );

            // ¿Quedan cobros vencidos sin pagar? Si no, levantar suspensión.
            const vencidosImpagos = await Cobro.count({
                where: {
                    id_local,
                    fecha_pago: null,
                    fecha_vence: { [Op.lt]: new Date() },
                },
                transaction: t,
            });

            if (vencidosImpagos === 0) {
                await Local.update(
                    { suspendido: false },
                    { where: { id_local }, transaction: t }
                );
            }

            return await Cobro.findByPk(cobro.id_cobro, {
                include: [{ model: TipoPago, attributes: ["id_tipo_pago", "tipo_pago"] }],
                transaction: t,
            });
        });
    }

    /**
     * Dispara el proceso mensual a mano. Útil como fallback de cron
     * cuando el event_scheduler está OFF en producción.
     */
    static async generarMensual() {
        await sequelize.query("CALL sp_generar_cobros_mensual()");
        return { ok: true, ejecutado_en: new Date() };
    }
}

export default CobroService;