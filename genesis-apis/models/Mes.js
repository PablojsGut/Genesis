// models/Mes.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mesCache = null;

async function cargarMeses() {
  if (mesCache) return mesCache;

  const file = path.join(__dirname, '../assets/mes.json');
  const data = await fs.readFile(file, 'utf-8');
  mesCache = JSON.parse(data);

  return mesCache;
}

export default class Mes {

  constructor(num_mes, nombre, abreviacion, semanas=[]) {
    this.num_mes = num_mes;
    this.nombre = nombre;
    this.abreviacion = abreviacion;
    this.semanas = semanas;
  }

  static async crear(num_mes, semanas=[]) {
    const meses = await cargarMeses();
    const info = meses.find(m => m.numero === num_mes);

    return new Mes(
      info.numero,
      info.nombre,
      info.abreviacion,
      semanas
    );
  }

}
