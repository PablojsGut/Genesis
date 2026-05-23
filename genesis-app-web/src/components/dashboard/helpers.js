export const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
export const DIAS = ["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

export const labelMes = (anio, mes) => `${MESES[mes - 1]} ${String(anio).slice(2)}`;
export const ordenarMes = (a, b) => (a.anio - b.anio) || (a.mes - b.mes);
export const ultimoMes = (arr) =>
  [...(arr || [])].sort((a, b) => (b.anio * 100 + b.mes) - (a.anio * 100 + a.mes))[0] || null;