export default class Semana {

  constructor(num_semana, dias=[], fecha_inicio=null, fecha_termino=null) {
    this.num_semana = num_semana;
    this.fecha_inicio = fecha_inicio;
    this.fecha_termino = fecha_termino;
    this.dias = dias;
  }

}
