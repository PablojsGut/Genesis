// services/codigo_cuenta.service.js
import CodigoCuenta from "../models/CodigoCuenta.js";
import {
  generarCodigoMemorable,
  hashSecret,
  verifySecret,
} from "../middleware/security.js";
import { getMailer } from "../config/mailer.js";

const DURACION_MINUTOS = 1;
const MAX_INTENTOS = 3;

export default class CodigoCuentaService {

  /**
   * Genera (o regenera) el código de una cuenta.
   * Devuelve solo el código visual para enviarlo por correo.
   */
  async generarCodigo(id_cuenta, { transaction } = {}) {
    const { raw, visual } = generarCodigoMemorable();
    const ahora = new Date();
    const expira = new Date(ahora.getTime() + DURACION_MINUTOS * 60 * 1000);
    const hash = await hashSecret(raw);

    await CodigoCuenta.upsert(
      {
        id_cuenta,
        codigo_hash: hash,
        generado_en: ahora,
        expira_en: expira,
        intentos_fallidos: 0,
        usado_en: null,
      },
      { transaction }
    );

    return { visual, expira_en: expira };
  }

  /**
   * Valida un código contra la BD.
   * Devuelve { ok: true } o { ok: false, motivo: "..." }
   * Maneja intentos_fallidos y marca como usado al expirar tras MAX_INTENTOS.
   */
  async validarCodigo(id_cuenta, codigoRaw) {
    const registro = await CodigoCuenta.findOne({ where: { id_cuenta } });

    if (!registro) {
      return { ok: false, motivo: "No hay un código activo. Solicita uno nuevo." };
    }
    if (registro.usado_en) {
      return { ok: false, motivo: "El código ya fue utilizado. Solicita uno nuevo." };
    }
    if (new Date() > registro.expira_en) {
      return { ok: false, motivo: "El código expiró. Solicita uno nuevo." };
    }
    if (registro.intentos_fallidos >= MAX_INTENTOS) {
      return { ok: false, motivo: "Se agotaron los intentos. Solicita uno nuevo." };
    }

    const valido = await verifySecret(registro.codigo_hash, codigoRaw);

    if (!valido) {
      const nuevosIntentos = registro.intentos_fallidos + 1;
      const update = { intentos_fallidos: nuevosIntentos };
      if (nuevosIntentos >= MAX_INTENTOS) {
        update.usado_en = new Date(); // se "consume" por exceso de intentos
      }
      await registro.update(update);
      const restantes = MAX_INTENTOS - nuevosIntentos;
      return {
        ok: false,
        motivo:
          restantes > 0
            ? `Código incorrecto. Te ${restantes === 1 ? "queda" : "quedan"} ${restantes} intento${restantes === 1 ? "" : "s"}.`
            : "Código incorrecto. Se agotaron los intentos, solicita uno nuevo.",
      };
    }

    // ✅ código correcto
    await registro.update({ usado_en: new Date() });
    return { ok: true };
  }

  async enviarCodigoLogin({ mail, nombre, codigoVisual }) {
    const mailer = getMailer();
    await mailer.verify();
    await mailer.sendMail({
      from: process.env.MAIL_FROM,
      to: mail,
      subject: "Genesis — Tu código de acceso",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
          <h2 style="color:#0d6efd">Genesis</h2>
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Tu código de acceso es:</p>
          <div style="font-size:28px;font-weight:bold;letter-spacing:4px;background:#f0f4ff;padding:16px;border-radius:8px;text-align:center;color:#0d6efd;font-family:monospace">
            ${codigoVisual}
          </div>
          <p style="margin-top:16px;color:#6c757d;font-size:13px">
            El código expira en ${DURACION_MINUTOS} minutos y solo puede usarse una vez.
            Tienes ${MAX_INTENTOS} intentos para ingresarlo correctamente.
            Si no solicitaste este código, ignora este correo.
          </p>
        </div>
      `,
    });
  }

  async enviarBienvenida({ mail, nombre }) {
    const mailer = getMailer();
    await mailer.verify();
    await mailer.sendMail({
      from: process.env.MAIL_FROM,
      to: mail,
      subject: "Genesis — Bienvenido/a",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
          <h2 style="color:#0d6efd">Genesis</h2>
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Se ha creado tu cuenta en Genesis. Para ingresar:</p>
          <ol style="color:#6c757d">
            <li>Accede a la página de inicio de sesión.</li>
            <li>Ingresa este correo electrónico.</li>
            <li>Te enviaremos un código de acceso de un solo uso.</li>
          </ol>
          <p style="color:#6c757d;font-size:13px">
            No necesitas contraseña: el código que recibirás cada vez sustituye al inicio de sesión tradicional.
          </p>
        </div>
      `,
    });
  }
}