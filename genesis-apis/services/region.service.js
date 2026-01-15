import { cargarDatos } from '../config/regiones_comunas.js';
import Region from '../models/Region.js';

class RegionService {

  // Lista de regiones con su número
  static async obtenerRegiones() {
    const data = await cargarDatos();
    if (!data) return [];

    return data.map(r => ({
      region: r.region,
      region_number: r.region_number
    }));
  }

  // Comunas por región
  static async obtenerComunasPorRegion(nombreRegion) {
    const data = await cargarDatos();
    if (!data) return [];

    const regiones = data.map(r => new Region(r));

    const region = regiones.find(
      r => r.name.toLowerCase() === nombreRegion.toLowerCase()
    );

    if (!region) return [];

    return region.provincias.flatMap(p => p.comunas);
  }

  // obtener región por código de comuna
  static async obtenerRegionPorCodigoComuna(codigoComuna) {
    const data = await cargarDatos();
    if (!data) return null;

    for (const region of data) {
      for (const provincia of region.provincias) {
        const comuna = provincia.comunas.find(
          c => c.code === codigoComuna
        );

        if (comuna) {
          return {
            region: region.region
          };
        }
      }
    }

    return null;
  }
}

export default RegionService;
