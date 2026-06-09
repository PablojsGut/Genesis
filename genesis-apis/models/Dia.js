// models/Dia.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let diasCache = null;

async function cargarDias() {
  if (diasCache) return diasCache;

  const file = path.join(__dirname, '../assets/dias.json');
  const data = await fs.readFile(file, 'utf-8');
  diasCache = JSON.parse(data);

  return diasCache;
}

export default class Dia {

  constructor(numero, nombre, abreviacion, es_feriado = false, nombre_feriado = null, isIrrenunciable = null, requiresSpecialValidation = null) {
    this.numero = numero;
    this.nombre = nombre;
    this.abreviacion = abreviacion;
    this.es_feriado = es_feriado;
    this.nombre_feriado = nombre_feriado;
    this.isIrrenunciable = isIrrenunciable;
    this.requiresSpecialValidation = requiresSpecialValidation;
  }

  static async crearDesdeFecha(fecha, feriados = []) {
    const dias = await cargarDias();

    const jsDay = fecha.getDay() || 7;
    const info = dias.find(d => d.numero === jsDay);

    const iso = fecha.toISOString().slice(0, 10);
    const feriado = feriados.find(f => f.date === iso);

    return new Dia(
      info.numero,
      info.nombre,
      info.abreviacion,
      !!feriado,
      feriado?.localName || null,
      feriado?.isIrrenunciable ?? null,
      feriado?.requiresSpecialValidation ?? null
    );
  }
}

