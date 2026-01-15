// utils/validators/empleado.js
import { unformatTelefonoChile } from "../normalizers/fono";
// Expresiones regulares
const regexNombreApellido = /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ]{0,14}$/;
const regexFono = /^9\d{8}$/; // Debe empezar por 9 y 9 dígitos totales
const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Validación básica de email
const regexRut = /^(\d{1,2}\d{3}\d{3})-?([\dkK])$/; // Formato RUT

// Función para validar RUT real con cálculo del DV
export const validarRut = (rut) => {
  if (!rut) return true; // Puede ser null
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
  const dvFinal = dvCalculado === 11 ? '0' : dvCalculado === 10 ? 'K' : dvCalculado.toString();

  return dvFinal === dv;
};

export const validarDatosEmpleado = (formData) => {
  const errores = {};
  const fono = unformatTelefonoChile(formData.fono);

  // Nombre
  if (!formData.nombre || !regexNombreApellido.test(formData.nombre)) {
    errores.nombre = "Nombre obligatorio, max 15 caracteres, sin números y con inicial mayúscula";
  }

  // Apellido Paterno
  if (!formData.ap_paterno || !regexNombreApellido.test(formData.ap_paterno)) {
    errores.ap_paterno = "Apellido paterno obligatorio, max 15 caracteres, sin números y con inicial mayúscula";
  }

  // Apellido Materno (opcional)
  if (formData.ap_materno && !regexNombreApellido.test(formData.ap_materno)) {
    errores.ap_materno = "Apellido materno max 15 caracteres, sin números y con inicial mayúscula";
  }

  // Nacimiento: puede ser null, no se valida
  // Fono (opcional)
  if (fono && !regexFono.test(fono)) {
    errores.fono = "Teléfono debe ser numérico, comenzar con 9 y tener 9 dígitos";
  }

  // Mail (opcional)
  if (formData.mail && !regexMail.test(formData.mail)) {
    errores.mail = "Email inválido";
  }

  // RUT (opcional)
  if (formData.rut && !validarRut(formData.rut)) {
    errores.rut = "RUT inválido";
  }

  return errores;
};
