// utils/validators/empleado.js
import { unformatTelefonoChile } from "../normalizers/fono";

// Expresiones regulares
// Acepta una o dos palabras (segundo nombre opcional), cada una con mayúscula inicial.
// Cada palabra: máx 15 caracteres. Total combinado limitado por la BD si aplica.
const regexNombre = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,29}( [A-Za-záéíóúÁÉÍÓÚñÑ][a-záéíóúñ]{0,29}){0,3}$/;
const regexApellido = /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ]{0,14}$/;
const regexFono = /^9\d{8}$/;
const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexRut = /^(\d{1,2}\d{3}\d{3})-?([\dkK])$/;

// Función para validar RUT real con cálculo del DV
export const validarRut = (rut) => {
  if (!rut || (typeof rut === "string" && rut.trim() === "")) return true;

  const match = rut.match(regexRut);
  if (!match) return false;

  const numero = match[1];
  let dv = match[2].toUpperCase();

  let suma = 0;
  let multiplo = 2;

  for (let i = numero.length - 1; i >= 0; i--) {
    suma += parseInt(numero[i], 10) * multiplo;
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }

  const dvCalculado = 11 - (suma % 11);
  const dvFinal =
    dvCalculado === 11 ? "0" : dvCalculado === 10 ? "K" : dvCalculado.toString();

  return dvFinal === dv;
};

export const validarDatosEmpleado = (formData) => {
  const errores = {};

  // 🟢 CAMPOS OBLIGATORIOS

  // Nombre (uno o dos nombres)
  if (
    !formData.nombre ||
    (typeof formData.nombre === "string" && formData.nombre.trim() === "")
  ) {
    errores.nombre = "Nombre es obligatorio";
  } else if (!regexNombre.test(formData.nombre)) {
    errores.nombre =
      "Nombre: hasta 4 palabras, primera con mayúscula inicial, sin números";
  }

  // Apellido Paterno
  if (
    !formData.ap_paterno ||
    (typeof formData.ap_paterno === "string" && formData.ap_paterno.trim() === "")
  ) {
    errores.ap_paterno = "Apellido paterno es obligatorio";
  } else if (!regexApellido.test(formData.ap_paterno)) {
    errores.ap_paterno =
      "Apellido paterno: max 15 caracteres, sin números y con inicial mayúscula";
  }

  // 🟢 CAMPOS OPCIONALES

  // Apellido Materno
  if (
    formData.ap_materno &&
    typeof formData.ap_materno === "string" &&
    formData.ap_materno.trim() !== ""
  ) {
    if (!regexApellido.test(formData.ap_materno)) {
      errores.ap_materno =
        "Apellido materno: max 15 caracteres, sin números y con inicial mayúscula";
    }
  }

  // Fono
  if (
    formData.fono &&
    typeof formData.fono === "string" &&
    formData.fono.trim() !== ""
  ) {
    const fono = unformatTelefonoChile(formData.fono);
    if (!regexFono.test(fono)) {
      errores.fono = "Teléfono debe ser numérico, comenzar con 9 y tener 9 dígitos";
    }
  }

  // Mail
  if (
    formData.mail &&
    typeof formData.mail === "string" &&
    formData.mail.trim() !== ""
  ) {
    if (!regexMail.test(formData.mail)) {
      errores.mail = "Email inválido";
    }
  }

  // RUT
  if (
    formData.rut &&
    typeof formData.rut === "string" &&
    formData.rut.trim() !== ""
  ) {
    if (!validarRut(formData.rut)) {
      errores.rut = "RUT inválido";
    }
  }

  return errores;
};