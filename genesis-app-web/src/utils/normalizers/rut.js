export const unformatRut = (rut) => {
  if (!rut) return "";
  return rut.replace(/\./g, "");
}