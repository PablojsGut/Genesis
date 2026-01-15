export const unformatTelefonoChile = (fono) => {
  if (!fono) return "";

  // Quitar todo lo que no sea número
  const numeros = fono.replace(/\D/g, "");

  // Si empieza con 56 → quitar prefijo
  if (numeros.startsWith("56")) {
    return numeros.slice(2);
  }

  return numeros;
};
