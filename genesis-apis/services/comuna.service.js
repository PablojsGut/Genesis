import { cargarDatos } from '../config/regiones_comunas.js';

class ComunaService {
  static async obtenerNombrePorCodigo(codigo) {
    const data = await cargarDatos();
    if (!data) return null;

    for (const region of data) {
      for (const provincia of region.provincias) {
        const comuna = provincia.comunas.find(c => c.code === codigo);
        if (comuna) {
          return comuna.name;
        }
      }
    }

    return null;
  }
}

export default ComunaService;
