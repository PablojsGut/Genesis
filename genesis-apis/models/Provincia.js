import Comuna from './Comuna.js';

export default class Provincia {
  constructor({ name, comunas = [] }) {
    this.name = name;
    this.comunas = comunas.map(comuna => new Comuna(comuna));
  }

  obtenerComunaPorCodigo(codigo) {
    return this.comunas.find(c => c.code === codigo) || null;
  }
}
