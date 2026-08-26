// services/empleado.service.js
import { sequelize } from "../config/database.js";
import { Op } from "sequelize";

import Empleado from "../models/Empleado.js";
import Direccion from "../models/Direccion.js";
import Sucursal from "../models/Sucursal.js";
import DetalleFuncion from "../models/DetalleFuncion.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";

export default class EmpleadoService {
    constructor() {}

    async getAll() {
        return await Empleado.findAll();
    }

    async getById(id) {
        const empleado = await Empleado.findByPk(id);
        if (!empleado) throw new Error("Empleado no encontrado");
        return empleado;
    }

    async create(data) {
        return await Empleado.create(data);
    }

    async update(id, data) {
        const empleado = await this.getById(id);
        return await empleado.update(data);
    }

    async delete(id) {
        const empleado = await this.getById(id);
        return await empleado.destroy();
    }

    async getDetalleEmpleadosSucursal(id_cuenta) {
        const detalles = await DetalleCuentaSucursal.findAll({
            where: { id_cuenta },
            include: [
                {
                    model: Sucursal,
                    include: [
                        { model: Color, attributes: ["nombre", "codigo_css"] },
                        { model: Direccion, attributes: ["id_direccion", "direccion", "link_maps"] },
                    ],
                },
            ],
        });

        if (!detalles || detalles.length === 0) {
            throw new Error("No hay sucursales asociadas a esta cuenta");
        }

        const resultado = await Promise.all(
            detalles.map(async (detalle) => {
                const sucursal = detalle.Sucursal.get({ plain: true });

                const empleados = await Empleado.findAll({
                    where: { id_sucursal: sucursal.id_sucursal },
                    include: [
                        {
                            // 👇 Direccion de empleado: ahora trae los campos nuevos
                            model: Direccion,
                            attributes: ["id_direccion", "direccion", "link_maps"],
                        },
                        {
                            model: DetalleFuncion,
                            include: [
                                {
                                    model: Funcion,
                                    attributes: ["id_funcion", "nombre", "id_color"],
                                    include: [{ model: Color, attributes: ["codigo_css"] }],
                                },
                            ],
                        },
                        {
                            model: NombreHuellero,
                            attributes: ["id_nombre_huellero", "nombre_empleado", "num"],
                            include: [{ model: Sucursal, attributes: ["nombre"] }],
                        },
                        {
                            model: DetalleJornada,
                            attributes: ["id_jornada", "registro"],
                            include: [
                                {
                                    model: TipoJornada,
                                    attributes: ["id_jornada", "jornada", "cant_horas"],
                                },
                            ],
                            order: [["registro", "DESC"]],
                            separate: true,
                        },
                    ],
                });

                return {
                    ...sucursal,
                    empleados_count: empleados.length,
                    empleados: empleados.map((emp) => {
                        const plain = emp.get({ plain: true });

                        const jornadaReciente = (plain.DetalleJornadas ?? [])
                            .sort((a, b) => (a.registro > b.registro ? -1 : 1))[0] ?? null;

                        return {
                            ...plain,
                            id_jornada: jornadaReciente?.TipoJornada?.id_jornada ?? null,
                            jornada_actual: jornadaReciente
                                ? {
                                      id_jornada: jornadaReciente.TipoJornada.id_jornada,
                                      jornada:    jornadaReciente.TipoJornada.jornada,
                                      cant_horas: jornadaReciente.TipoJornada.cant_horas,
                                      registro:   jornadaReciente.registro,
                                  }
                                : null,
                        };
                    }),
                };
            })
        );

        return resultado;
    }

    async updateDatosCard(id_empleado, data) {
        const empleado = await this.getById(id_empleado);

        if (!data.nombre || !data.ap_paterno) {
            throw new Error("Nombre y Apellido Paterno son obligatorios");
        }

        const camposActualizables = ["nombre", "ap_paterno", "ap_materno", "apodo", "nacimiento", "fono", "mail", "rut"];
        const dataFiltrada = {};
        camposActualizables.forEach((campo) => {
            if (campo in data) dataFiltrada[campo] = data[campo];
        });

        return await empleado.update(dataFiltrada);
    }

    /**
     * Actualiza la dirección del empleado.
     * - Si vienen ambos vacíos → desvincula (id_direccion = null), sin borrar el registro Direccion.
     * - Si el empleado ya tiene Direccion → actualiza ese registro in-place.
     * - Si no tiene → crea una nueva Direccion y le pone la FK.
     */
    async updateDireccion(id_empleado, { direccion, link_maps } = {}) {
        const empleado = await this.getById(id_empleado);

        const direccionTxt = (direccion ?? "").trim() || null;
        const linkTxt      = (link_maps ?? "").trim() || null;

        // Limpiar → desvincular
        if (!direccionTxt && !linkTxt) {
            await empleado.update({ id_direccion: null });
            return { id_direccion: null, direccion: null, link_maps: null };
        }

        const t = await sequelize.transaction();
        try {
            let id_direccion = empleado.id_direccion;

            if (id_direccion) {
                // Update in-place
                const dir = await Direccion.findByPk(id_direccion, { transaction: t });
                if (dir) {
                    await dir.update(
                        { direccion: direccionTxt, link_maps: linkTxt },
                        { transaction: t }
                    );
                } else {
                    // FK huérfana → caer al create
                    id_direccion = null;
                }
            }

            if (!id_direccion) {
                const nueva = await Direccion.create(
                    { direccion: direccionTxt, link_maps: linkTxt },
                    { transaction: t }
                );
                await empleado.update({ id_direccion: nueva.id_direccion }, { transaction: t });
                id_direccion = nueva.id_direccion;
            }

            await t.commit();
            return { id_direccion, direccion: direccionTxt, link_maps: linkTxt };
        } catch (err) {
            await t.rollback();
            throw err;
        }
    }

    async updateCotizacion(id_empleado, cotizacion) {
        const empleado = await this.getById(id_empleado);

        if (typeof cotizacion !== "boolean") {
            throw new Error("El campo cotizacion debe ser booleano");
        }

        return await empleado.update({ cotizacion });
    }

    async updateEstado(id_empleado, estado) {
        const empleado = await this.getById(id_empleado);

        const validos = ["ACTIVO", "INACTIVO", "DESPEDIDO"];
        if (!validos.includes(estado)) {
            throw new Error("El campo estado debe ser ACTIVO, INACTIVO o DESPEDIDO");
        }

        return await empleado.update({ estado });
    }

    async updateSucursal(id_empleado, id_sucursal) {
        if (!id_sucursal) throw new Error("El id_sucursal es obligatorio");

        const empleado = await this.getById(id_empleado);

        const sucursal = await Sucursal.findByPk(id_sucursal);
        if (!sucursal) throw new Error("Sucursal no encontrada");

        await empleado.update({ id_sucursal });
        return empleado;
    }

    async createEmpleadoCompleto(data) {
        const t = await sequelize.transaction();

        try {
            const { funciones, id_jornada, direccion, link_maps, ...datosEmpleado } = data;

            // ── Validaciones previas ──────────────────────────────────────
            const sucursal = await Sucursal.findByPk(datosEmpleado.id_sucursal, { transaction: t });
            if (!sucursal) throw new Error("Sucursal no existe");

            if (!Array.isArray(funciones) || funciones.length === 0) {
                throw new Error("El empleado debe tener al menos una función asignada");
            }

            if (!id_jornada) {
                throw new Error("La jornada es obligatoria");
            }

            // ── Dirección (opcional): crear Direccion si viene info ───────
            let id_direccion = null;
            const direccionTxt = (direccion ?? "").trim() || null;
            const linkTxt      = (link_maps ?? "").trim() || null;
            if (direccionTxt || linkTxt) {
                const nuevaDir = await Direccion.create(
                    { direccion: direccionTxt, link_maps: linkTxt },
                    { transaction: t }
                );
                id_direccion = nuevaDir.id_direccion;
            }

            // ── Crear empleado ────────────────────────────────────────────
            const empleado = await Empleado.create(
                { ...datosEmpleado, id_direccion },
                { transaction: t }
            );

            // ── Funciones ─────────────────────────────────────────────────
            const funcionesUnicas = [...new Set(funciones)];
            const funcionesDB = await Funcion.findAll({
                where: { id_funcion: funcionesUnicas },
                attributes: ["id_funcion"],
                transaction: t,
            });

            const idsValidos   = funcionesDB.map((f) => f.id_funcion);
            const idsInvalidos = funcionesUnicas.filter((id) => !idsValidos.includes(id));
            if (idsInvalidos.length > 0) {
                throw new Error(`Funciones no existen: ${idsInvalidos.join(", ")}`);
            }

            await DetalleFuncion.bulkCreate(
                idsValidos.map((id_funcion) => ({
                    id_empleado: empleado.id_empleado,
                    id_funcion,
                    registro: new Date(),
                })),
                { transaction: t }
            );

            // ── Jornada ───────────────────────────────────────────────────
            await DetalleJornada.create(
                {
                    id_empleado: empleado.id_empleado,
                    id_jornada,
                    registro: new Date(),
                },
                { transaction: t }
            );

            await t.commit();
            return await this.getById(empleado.id_empleado);

        } catch (error) {
            await t.rollback();
            throw error;
        }
    }

    async getCumpleaniosMes(mes) {
        if (!mes || mes < 1 || mes > 12) throw new Error("Mes inválido");

        const empleados = await Empleado.findAll({
            attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "nacimiento"],
            where: { nacimiento: { [Op.ne]: null } },
        });

        const resultado = empleados
            .filter((emp) => {
                const raw = emp.getDataValue("nacimiento");
                if (!raw) return false;
                return (new Date(raw).getUTCMonth() + 1) === mes;
            })
            .map((emp) => {
                const raw = emp.getDataValue("nacimiento");
                const fecha = new Date(raw);
                const dd = String(fecha.getUTCDate()).padStart(2, "0");
                const mm = String(fecha.getUTCMonth() + 1).padStart(2, "0");

                let nombre = `${emp.nombre} ${emp.ap_paterno}`;
                if (emp.ap_materno) nombre += ` ${emp.ap_materno.charAt(0)}.`;

                return {
                    id_empleado: emp.id_empleado,
                    nombre,
                    fecha_nacimiento: `${dd}/${mm}`,
                };
            })
            .sort((a, b) => {
                const [da] = a.fecha_nacimiento.split("/");
                const [db] = b.fecha_nacimiento.split("/");
                return parseInt(da) - parseInt(db);
            });

        return resultado;
    }

    async getEmpleadoFiltroTurno({ id_sucursal, id_funcion, id_local } = {}) {
        if (!id_local) throw new Error("id_local es requerido");

        // Sucursales que pertenecen al local del usuario (derivado del JWT).
        const sucursalesLocal = await Sucursal.findAll({
            where: { id_local },
            attributes: ["id_sucursal"],
            raw: true,
        });
        const idsLocal = sucursalesLocal.map((s) => s.id_sucursal);

        const whereEmpleado = { estado: "ACTIVO" };
        if (id_sucursal) {
            // Si piden una sucursal concreta, debe pertenecer al local del usuario.
            if (!idsLocal.includes(Number(id_sucursal))) {
                throw new Error("La sucursal no pertenece a tu local");
            }
            whereEmpleado.id_sucursal = id_sucursal;
        } else {
            // Sin sucursal explícita, acotamos a todas las del local (nunca global).
            whereEmpleado.id_sucursal = { [Op.in]: idsLocal };
        }

        const include = [];

        if (id_funcion) {
            include.push({
                model: DetalleFuncion,
                required: true,
                where: { id_funcion },
                attributes: [],
            });
        }

        const empleados = await Empleado.findAll({
            attributes: ["id_empleado", "nombre", "ap_paterno", "apodo"],
            where: whereEmpleado,
            include,
            order: [["nombre", "ASC"]],
            // 1. Usamos raw: true para que Sequelize devuelva objetos JSON limpios de JS
            // en lugar de instancias pesadas del modelo.
            raw: true, 
        });

        return empleados.map((e) => {
            let nombreMostrar = "";

            // Verificamos si el apodo es un string válido y no está vacío
            const tieneApodo = typeof e.apodo === "string" && e.apodo.trim() !== "";

            if (tieneApodo) {
                nombreMostrar = e.apodo.trim();
            } else {
                // Limpiamos los nombres y apellidos para evitar nulos/undefined
                const nombreCompleto = e.nombre ? String(e.nombre).trim() : "";
                const apellidoPaterno = e.ap_paterno ? String(e.ap_paterno).trim() : "";

                // Tomamos solo el primer nombre
                const primerNombre = nombreCompleto.split(" ")[0];

                // Si hay apellido, tomamos el primer caracter en mayúscula más el punto
                const inicialApellido = apellidoPaterno.length > 0 
                    ? `${apellidoPaterno.charAt(0).toUpperCase()}.` 
                    : "";

                // Si existe la inicial, concatenamos. Si no, solo el primer nombre
                nombreMostrar = inicialApellido ? `${primerNombre} ${inicialApellido}` : primerNombre;
            }

            return {
                id_empleado: e.id_empleado,
                nombre: nombreMostrar,
            };
        });
    }

    async updateLocalCard(id_empleado, { id_sucursal, cotizacion, arreglo_funciones, id_jornada }) {
        const empleado = await this.getById(id_empleado);

        await empleado.update({ id_sucursal, cotizacion });

        if (!arreglo_funciones || arreglo_funciones.length === 0) {
            throw new Error("El empleado debe tener al menos una función asignada");
        }

        const registro = new Date();

        const funcionesActuales = await DetalleFuncion.findAll({ where: { id_empleado } });

        const idsActuales = funcionesActuales.map((f) => f.id_funcion);
        const idsNuevas   = arreglo_funciones.map(Number);

        const idsEliminar = idsActuales.filter((id) => !idsNuevas.includes(id));
        if (idsEliminar.length > 0) {
            await DetalleFuncion.destroy({ where: { id_empleado, id_funcion: idsEliminar } });
        }

        const idsAgregar = idsNuevas.filter((id) => !idsActuales.includes(id));
        for (const id_funcion of idsAgregar) {
            await DetalleFuncion.create({ id_empleado, id_funcion, registro });
        }

        if (id_jornada !== undefined && id_jornada !== null) {
            const jornadaActual = await DetalleJornada.findOne({
                where: { id_empleado },
                order: [["registro", "DESC"]],
            });

            const jornadaCambio =
                !jornadaActual || jornadaActual.id_jornada !== Number(id_jornada);

            if (jornadaCambio) {
                if (jornadaActual) {
                    const hoy      = new Date();
                    const regAntes = new Date(jornadaActual.registro);

                    const diffMeses =
                        (hoy.getFullYear() - regAntes.getFullYear()) * 12 +
                        (hoy.getMonth() - regAntes.getMonth());

                    if (diffMeses < 1) {
                        throw new Error(
                            "No se puede cambiar la jornada hasta que haya pasado al menos un mes desde el último cambio"
                        );
                    }
                }

                await DetalleJornada.create({ id_empleado, id_jornada, registro });
            }
        }

        return { message: "Datos de local actualizados correctamente" };
    }
}