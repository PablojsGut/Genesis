//services/cuenta.service.js
import Cuenta from "../models/Cuenta.js";
import argon2 from "argon2";

const MAX_INTENTOS = 5;

// 🔐 puedes guardar esto en .env
const PEPPER = process.env.PEPPER;

export default class CuentaService {

  // ==========================
  // 🔐 CREAR CUENTA
  // ==========================
  async crearCuenta(data) {

    const existe = await Cuenta.findOne({ where: { mail: data.mail } });
    if (existe) throw new Error("No se pudo crear la cuenta");

    const hash = await argon2.hash(data.psw + PEPPER, {
      type: argon2.argon2id,
      memoryCost: 2 ** 16,  // 64MB
      timeCost: 3,
      parallelism: 1,
      hashLength: 32
    });

    return await Cuenta.create({
      ...data,
      psw: hash,
      intentos_fallidos: 0,
      bloqueada: false,
      activada: true
    });
  }

  // ==========================
  // 🔐 LOGIN SEGURO
  // ==========================
  async login(mail, password) {

    const cuenta = await Cuenta.findOne({ where: { mail } });

    // 🔒 Mensaje genérico anti-enumeración
    const errorGenerico = new Error("Credenciales inválidas");

    if (!cuenta) throw errorGenerico;

    if (!cuenta.activada || cuenta.bloqueada)
      throw new Error("Cuenta desactivada o bloqueada");

    const valido = await argon2.verify(
      cuenta.psw,
      password + PEPPER
    );

    if (!valido) {
      await this.incrementarIntentos(cuenta);
      throw errorGenerico;
    }

    // ✅ Login correcto
    await cuenta.update({
      intentos_fallidos: 0
    });

    return cuenta;
  }

  // ==========================
  // 🚨 CONTROL INTENTOS
  // ==========================
  async incrementarIntentos(cuenta) {

    const nuevosIntentos = cuenta.intentos_fallidos + 1;

    if (nuevosIntentos >= MAX_INTENTOS) {
      await cuenta.update({
        intentos_fallidos: nuevosIntentos,
        bloqueada: true,
        fecha_bloqueo: new Date()
      });
    } else {
      await cuenta.update({
        intentos_fallidos: nuevosIntentos
      });
    }
  }

}