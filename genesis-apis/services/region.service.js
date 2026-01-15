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
}

export default RegionService;
