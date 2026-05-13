import CobroService from "../services/cobro.service.js";

export const getPendientes = async (req, res) => {
    try {
        const id_local = req.user.local;
        const data = await CobroService.getPendientes(id_local);
        res.json(data);
    } catch (err) {
        console.error("getPendientes:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al obtener cobros pendientes",
        });
    }
};

export const getHistorial = async (req, res) => {
    try {
        const id_local = req.user.local;
        const { anio, estado } = req.query;
        const data = await CobroService.getHistorial(id_local, {
            anio: anio ? Number(anio) : undefined,
            estado,
        });
        res.json(data);
    } catch (err) {
        console.error("getHistorial:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al obtener historial de cobros",
        });
    }
};

export const pagar = async (req, res) => {
    try {
        const id_local = req.user.local;
        const id_cobro = Number(req.params.id_cobro);
        const { id_tipo_pago } = req.body;

        if (!id_tipo_pago) {
            return res.status(400).json({ message: "id_tipo_pago es requerido" });
        }

        const cobro = await CobroService.pagar(id_cobro, id_local, id_tipo_pago);
        res.json(cobro);
    } catch (err) {
        console.error("pagar:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al pagar cobro",
        });
    }
};