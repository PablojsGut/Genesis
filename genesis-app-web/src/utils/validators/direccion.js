// utils/validators/direccion.js
export const validarDireccion = (formData) => {
  const errores = {};

  const { calle, num, dpto, id_comuna } = formData;

  // 🔹 Detectar si el usuario empezó a ingresar dirección
  const hayAlgoIngresado =
    (calle && calle.trim() !== "") ||
    (num && num.trim() !== "") ||
    (dpto && dpto.trim() !== "") ||
    (id_comuna && id_comuna !== "");

  // ✅ Caso 1: todo vacío → válido
  if (!hayAlgoIngresado) {
    return errores; // sin errores
  }

  // ❌ Caso 2: empezó a escribir → validar completo

  // Calle
  if (!calle || calle.trim() === "") {
    errores.calle = "La calle es obligatoria";
  } else if (calle.length > 100) {
    errores.calle = "La calle no puede superar los 100 caracteres";
  }

  // Número
  if (!num || num.trim() === "") {
    errores.num = "El número es obligatorio";
  } else {
    const numLimpio = num.trim();
    
    // 🟢 VALIDAR QUE SEA NUMÉRICO
    if (!/^\d+$/.test(numLimpio)) {
      errores.num = "El número debe contener solo dígitos";
    } else if (numLimpio.length > 10) {
      errores.num = "El número no puede superar los 10 caracteres";
    }
  }

  // Departamento (opcional)
  if (dpto && dpto.length > 10) {
    errores.dpto = "El departamento no puede superar los 10 caracteres";
  }

  // Comuna (obligatoria si empezó)
  if (!id_comuna) {
    errores.id_comuna = "Debe seleccionar una comuna";
  }

  return errores;
};
