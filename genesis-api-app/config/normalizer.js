// config/normalizer.js
export function formatearTelefonoChile(fono) {
  if (!fono) return null;

  // 🔹 Eliminamos cualquier carácter que no sea número
  const digitos = fono.toString().replace(/\D/g, "");

  // 🔹 Si viene como 911223344 ⇒ agregamos prefijo "56"
  let base = digitos;
  if (digitos.length === 9 && digitos.startsWith("9")) {
    base = "56" + digitos; 
  }

  // 🔹 Si ya viene como 56911223344 ⇒ lo aceptamos igual
  if (base.length === 11 && base.startsWith("56")) {
    const numero = base.slice(2);   // 9 + 8 dígitos
    return `+56 ${numero[0]} ${numero.slice(1, 5)} ${numero.slice(5)}`;
  }

  // ❌ Sino, devolvemos tal cual (o puedes lanzar error)
  return fono;
}

export function formatRut(rut) {
  if (!rut) return "";

  // Separar dígito verificador
  const [numero, dv] = rut.replace(/\./g, "").split("-");

  if (!numero) return rut;

  // Insertar puntos cada 3 dígitos desde el final
  const numeroConPuntos = numero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return dv ? `${numeroConPuntos}-${dv}` : numeroConPuntos;
}
