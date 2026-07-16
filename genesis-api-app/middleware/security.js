// middleware/security.js
import bcrypt from "bcryptjs";
import crypto from "crypto";

// bcryptjs es JavaScript puro (sin compilación nativa), necesario en hosting
// cPanel compartido que no soporta argon2/bcrypt nativos. El coste 10 equilibra
// UX/seguridad para un OTP efímero (5 min, un solo uso); pure-JS es más lento
// que el nativo. Ajustable: bajar a 9 si el login se siente lento, subir a 11-12
// para más seguridad.
const SALT_ROUNDS = 10;

export function getPepper() {
  return process.env.PEPPER;
}

export async function hashSecret(secret) {
  return await bcrypt.hash(secret + getPepper(), SALT_ROUNDS);
}

export async function verifySecret(hash, secret) {
  try {
    return await bcrypt.compare(secret + getPepper(), hash);
  } catch {
    // Hashes viejos (formato argon2) o corruptos → false, nunca lanza.
    return false;
  }
}

/**
 * Genera un código memorable de N caracteres alfabéticos en mayúsculas.
 * Excluye I, O para evitar confusión visual con 1 y 0.
 * Devuelve: { raw: "WUAPOO", visual: "W-U-A-P-O-O" }
 */
export function generarCodigoMemorable(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = crypto.randomBytes(length);
  let raw = "";
  for (let i = 0; i < length; i++) {
    raw += chars[bytes[i] % chars.length];
  }
  return {
    raw,
    visual: raw.split("").join("-"),
  };
}

/**
 * Normaliza lo que envía el usuario: quita guiones/espacios y pasa a mayúsculas.
 */
export function normalizarCodigo(input) {
  if (!input) return "";
  return String(input).replace(/[\s-]/g, "").toUpperCase();
}