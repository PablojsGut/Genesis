// middleware/security.js
import argon2 from "argon2";
import crypto from "crypto";

export function getPepper() {
  return process.env.PEPPER;
}

export async function hashSecret(secret) {
  return await argon2.hash(secret + getPepper(), {
    type: argon2.argon2id,
    memoryCost: 2 ** 16,
    timeCost: 3,
    parallelism: 1,
    hashLength: 32,
  });
}

export async function verifySecret(hash, secret) {
  try {
    return await argon2.verify(hash, secret + getPepper());
  } catch {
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