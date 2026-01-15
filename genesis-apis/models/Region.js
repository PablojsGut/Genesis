import Provincia from './Provincia.js';

export default class Region {
  constructor({
    region,
    region_number,
    region_iso_3166_2,
    provincias = []
  }) {
    this.name = region;
    this.number = region_number;
    this.iso = region_iso_3166_2;
    this.provincias = provincias.map(p => new Provincia(p));
  }

  obtenerComunaPorCodigo(codigo) {
    for (const provincia of this.provincias) {
      const comuna = provincia.obtenerComunaPorCodigo(codigo);
      if (comuna) return comuna;
    }
    return null;
  }
}
