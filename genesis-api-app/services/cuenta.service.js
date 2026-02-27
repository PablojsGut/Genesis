import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import Local from "../models/Local.js";
import argon2 from "argon2";

const MAX_INTENTOS = 5;

export default class CuentaService {

  getPepper() {
    return process.env.PEPPER;
  }

  async crearCuenta(data) {

    const existe = await Cuenta.findOne({ where: { mail: data.mail } });
    if (existe) throw new Error("No se pudo crear la cuenta");

    const hash = await argon2.hash(data.psw + this.getPepper(), {
      type: argon2.argon2id,
      memoryCost: 2 ** 16,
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

  async login(mail, password) {

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        {
          model: TipoCuenta,
          as: "rol",
          attributes: ["tipo_cuenta"]
        },
        {
          model: Local,
          attributes: ["nombre_local"] // 👈 AQUÍ
        }
      ]
    });

    if (!cuenta) {
      throw new Error("Credenciales inválidas");
    }

    const valido = await argon2.verify(
      cuenta.psw,
      password + this.getPepper()
    );

    if (!valido) {
      await this.incrementarIntentos(cuenta);
      throw new Error("Credenciales inválidas");
    }

    await cuenta.update({ intentos_fallidos: 0 });

    return cuenta;
  }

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