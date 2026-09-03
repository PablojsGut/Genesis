import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  postLoginSolicitar,
  postLoginVerificar,
} from "../utils/apis/api-app/post";
import { useAuth } from "../context/AuthContext";

import LoginShowcase from "../components/login/LoginShowcase";
import OtpInput from "../components/login/OtpInput";

const DURACION_CODIGO_SEG = 1 * 60; // 1 minuto
const COOLDOWN_REENVIO_SEG = 30;

function Login() {
  const navigate = useNavigate();
  const { authenticated, loading: authLoading, login } = useAuth();
  const otpRef = useRef(null);

  // Si ya hay sesión válida (cookie), no mostramos el login.
  useEffect(() => {
    if (!authLoading && authenticated) navigate("/", { replace: true });
  }, [authLoading, authenticated, navigate]);

  // El login ocupa toda la pantalla (login-viewport, 100svh); el padding/
  // max-width del #root global (App.css) le suma alto de más y rompe el
  // "cabe justo sin scroll". Se anula solo mientras esta página está montada.
  useEffect(() => {
    document.body.classList.add("login-page");
    return () => document.body.classList.remove("login-page");
  }, []);

  // "solicitar" → pide correo; "verificar" → pide código
  const [vista, setVista] = useState("solicitar");

  // ── Estado solicitar ───────────────────────────
  const [mail, setMail] = useState("");
  const [errorMail, setErrorMail] = useState("");
  const [enviando, setEnviando] = useState(false);

  // ── Estado verificar ───────────────────────────
  const [codigo, setCodigo] = useState("");
  const [errorCodigo, setErrorCodigo] = useState("");
  const [verificando, setVerificando] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(0);
  const [cooldownReenvio, setCooldownReenvio] = useState(0);

  // ── Solicitar código ───────────────────────────
  const handleSolicitar = async (e) => {
    e?.preventDefault();
    setErrorMail("");

    if (!mail.trim()) {
      setErrorMail("Ingresa tu correo");
      return;
    }

    setEnviando(true);
    try {
      await postLoginSolicitar(mail.trim());
      setVista("verificar");
      setSegundosRestantes(DURACION_CODIGO_SEG);
      setCooldownReenvio(COOLDOWN_REENVIO_SEG);
      setCodigo("");
      setErrorCodigo("");
    } catch (err) {
      setErrorMail(err.message || "No se pudo enviar el código");
    } finally {
      setEnviando(false);
    }
  };

  // ── Verificar código ───────────────────────────
  const handleVerificar = async (codigoFinal) => {
    if (verificando) return;
    setErrorCodigo("");
    setVerificando(true);

    try {
      await postLoginVerificar(mail.trim(), codigoFinal);
      // El backend dice que el login fue exitoso y debería haber dejado la
      // cookie httpOnly; confirmamos contra /cuenta/me en vez de asumirlo, así
      // detectamos de inmediato si la cookie no llegó a guardarse (en vez de
      // que el usuario se vea "logueado" y la sesión se caiga en la primera
      // navegación real).
      const session = await login();
      if (!session) {
        setErrorCodigo(
          "No se pudo iniciar sesión: el navegador no guardó la sesión. Intenta de nuevo."
        );
        otpRef.current?.reset();
        return;
      }
      navigate("/");
    } catch (err) {
      setErrorCodigo(err.message || "Código inválido");
      otpRef.current?.reset();
    } finally {
      setVerificando(false);
    }
  };

  // ── Reenviar código ────────────────────────────
  const handleReenviar = async () => {
    if (cooldownReenvio > 0 || enviando) return;
    setErrorCodigo("");
    setEnviando(true);
    try {
      await postLoginSolicitar(mail.trim());
      setSegundosRestantes(DURACION_CODIGO_SEG);
      setCooldownReenvio(COOLDOWN_REENVIO_SEG);
      otpRef.current?.reset();
      setCodigo("");
    } catch (err) {
      setErrorCodigo(err.message || "No se pudo reenviar el código");
    } finally {
      setEnviando(false);
    }
  };

  // ── Volver atrás ───────────────────────────────
  const handleVolver = () => {
    setVista("solicitar");
    setCodigo("");
    setErrorCodigo("");
    setSegundosRestantes(0);
    setCooldownReenvio(0);
  };

  // ── Countdown de expiración ────────────────────
  useEffect(() => {
    if (vista !== "verificar" || segundosRestantes <= 0) return;
    const id = setInterval(() => {
      setSegundosRestantes((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [vista, segundosRestantes]);

  // ── Cooldown de reenvío ────────────────────────
  useEffect(() => {
    if (cooldownReenvio <= 0) return;
    const id = setInterval(() => {
      setCooldownReenvio((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [cooldownReenvio]);

  const formatTiempo = (seg) => {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const codigoExpirado =
    vista === "verificar" && segundosRestantes === 0;

  return (
    <div className="container-fluid login-viewport">
      <div className="row login-viewport">

        {/* ───────── COLUMNA LOGIN ───────── */}
        <div
          className="col-lg-4 d-flex align-items-center justify-content-center bg-white p-3 p-sm-4"
          style={{
            boxShadow: "0 0 30px rgba(0,0,0,0.08)",
            zIndex: 2,
          }}
        >
          <div style={{ width: "100%", maxWidth: "420px" }}>

            {/* Logo */}
            <div className="text-center mb-3 mb-sm-4">
              <img
                src={`${import.meta.env.BASE_URL}icons/Genesis-logo.ico`}
                alt="Genesis"
                width={64}
                height={64}
                className="mb-2"
              />
              <h1 className="fw-bold text-primary mb-2">Genesis</h1>
              <p className="text-muted mb-0">
                {vista === "solicitar"
                  ? "Bienvenido nuevamente"
                  : "Verifica tu identidad"}
              </p>
            </div>

            {/* ── PASO 1: solicitar ── */}
            {vista === "solicitar" && (
              <>
                <h3 className="fw-semibold mb-2">Iniciar sesión</h3>
                <p className="text-muted small mb-3">
                  Ingresa tu correo y te enviaremos un código de acceso
                  de un solo uso.
                </p>

                <form onSubmit={handleSolicitar}>
                  {errorMail && (
                    <div className="alert alert-danger py-2">
                      {errorMail}
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label">Correo</label>
                    <input
                      type="email"
                      className={`form-control form-control-lg ${
                        errorMail ? "is-invalid" : ""
                      }`}
                      placeholder="correo@ejemplo.com"
                      value={mail}
                      onChange={(e) => setMail(e.target.value)}
                      disabled={enviando}
                      autoFocus
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 shadow-sm"
                    disabled={enviando}
                  >
                    {enviando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Enviando código...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-envelope me-2"></i>
                        Enviar código
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* ── PASO 2: verificar ── */}
            {vista === "verificar" && (
              <>
                <h3 className="fw-semibold mb-2">Ingresa el código</h3>
                <p className="text-muted small mb-3">
                  Enviamos un código de 6 caracteres a{" "}
                  <strong>{mail}</strong>. Tienes 3 intentos.
                </p>

                {errorCodigo && (
                  <div className="alert alert-danger py-2">
                    {errorCodigo}
                  </div>
                )}

                <div className="mb-2">
                  <OtpInput
                    ref={otpRef}
                    length={6}
                    onChange={(valor) => {
                      setCodigo(valor);
                      // Limpia el error al reescribir: si no, el borde rojo y la
                      // alerta quedan fijos hasta el siguiente intento y estorban.
                      if (errorCodigo) setErrorCodigo("");
                    }}
                    onComplete={handleVerificar}
                    disabled={verificando || codigoExpirado}
                    error={!!errorCodigo}
                  />
                </div>

                {/* Countdown */}
                <div className="text-center mb-3">
                  {codigoExpirado ? (
                    <span className="text-danger small">
                      <i className="bi bi-exclamation-circle me-1"></i>
                      El código expiró. Solicita uno nuevo.
                    </span>
                  ) : (
                    <span className="text-muted small">
                      <i className="bi bi-clock me-1"></i>
                      Expira en {formatTiempo(segundosRestantes)}
                    </span>
                  )}
                </div>

                {/* Botón verificar manual (fallback si onComplete falla) */}
                <button
                  type="button"
                  className="btn btn-primary btn-lg w-100 mb-2"
                  onClick={() => handleVerificar(codigo)}
                  disabled={
                    verificando ||
                    codigoExpirado ||
                    codigo.length !== 6
                  }
                >
                  {verificando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Verificando...
                    </>
                  ) : (
                    "Ingresar"
                  )}
                </button>

                {/* Reenviar */}
                <button
                  type="button"
                  className="btn btn-outline-secondary w-100 mb-2"
                  onClick={handleReenviar}
                  disabled={cooldownReenvio > 0 || enviando}
                >
                  {enviando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Enviando...
                    </>
                  ) : cooldownReenvio > 0 ? (
                    `Reenviar código en ${cooldownReenvio}s`
                  ) : (
                    <>
                      <i className="bi bi-arrow-clockwise me-2"></i>
                      Reenviar código
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-link w-100 text-decoration-none"
                  onClick={handleVolver}
                  disabled={verificando}
                >
                  ← Cambiar correo
                </button>
              </>
            )}
          </div>
        </div>

        {/* ───────── SHOWCASE ───────── */}
        <div className="col-lg-8 d-none d-lg-block p-0">
          <LoginShowcase />
        </div>
      </div>
    </div>
  );
}

export default Login;