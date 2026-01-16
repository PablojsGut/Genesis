// utils/validators/direccion.js
export const validarDireccion = (formData) => {
  const errores = {};

  // Calle
  if (!formData.calle || formData.calle.trim() === "") {
    errores.calle = "La calle es obligatoria";
  } else if (formData.calle.length > 100) {
    errores.calle = "La calle no puede superar los 100 caracteres";
  }

  // Número
  if (!formData.num || formData.num.trim() === "") {
    errores.num = "El número es obligatorio";
  } else if (formData.num.length > 10) {
    errores.num = "El número no puede superar los 10 caracteres";
  }

  // Departamento (opcional)
  if (formData.dpto && formData.dpto.length > 10) {
    errores.dpto = "El departamento no puede superar los 10 caracteres";
  }

  // Comuna (obligatoria)
  if (!formData.id_comuna) {
    errores.id_comuna = "Debe seleccionar una comuna";
  }

  return errores;
};
