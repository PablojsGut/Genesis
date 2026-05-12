import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  postLogin,
  postRecuperarContrasena,
} from "../utils/apis/api-app/post";

import LoginShowcase from "../components/login/LoginShowcase";

function Login() {
  const navigate = useNavigate();
  const [vista, setVista] = useState("login");

  // ── Login ─────────────────────────────────────
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const validate = () => {
    const err = {};

    if (!form.email.trim())
      err.email = "Debe ingresar un correo";

    if (!form.password)
      err.password = "Debe ingresar contraseña";
    else if (
      form.password.length < 8 ||
      form.password.length > 15
    )
      err.password =
        "La contraseña debe tener entre 8 y 15 caracteres";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      const response = await postLogin(
        form.email,
        form.password
      );

      localStorage.setItem("token", response.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.usuario)
      );

      navigate("/");
    } catch {
      setErrors({
        general: "Correo o contraseña incorrectos",
      });
    }
  };

  // ── Recuperar ─────────────────────────────────
  const [mailRecuperar, setMailRecuperar] = useState("");
  const [recuperando, setRecuperando] = useState(false);
  const [mensajeOk, setMensajeOk] = useState("");
  const [errorRecuperar, setErrorRecuperar] = useState("");

  const handleRecuperar = async (e) => {
    e.preventDefault();

    if (!mailRecuperar.trim()) {
      setErrorRecuperar("Ingresa tu correo");
      return;
    }

    setRecuperando(true);
    setErrorRecuperar("");

    try {
      const res = await postRecuperarContrasena(mailRecuperar);
      setMensajeOk(res.message);
    } catch {
      setErrorRecuperar(
        "No se pudo enviar el correo. Intenta más tarde."
      );
    } finally {
      setRecuperando(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100">
      <div className="row min-vh-100">

        {/* ───────── LOGIN ───────── */}
        <div
          className="col-lg-4 d-flex align-items-center justify-content-center bg-white p-4"
          style={{
            boxShadow: "0 0 30px rgba(0,0,0,0.08)",
            zIndex: 2,
          }}
        >
          <div style={{ width: "100%", maxWidth: "420px" }}>

            {/* Logo/Título */}
            <div className="text-center mb-5">
              <h1 className="fw-bold text-primary mb-2">
                Genesis
              </h1>

              <p className="text-muted">
                Bienvenido nuevamente
              </p>
            </div>

            {/* LOGIN */}
            {vista === "login" && (
              <>
                {errors.general && (
                  <div className="alert alert-danger">
                    {errors.general}
                  </div>
                )}

                <h3 className="fw-semibold mb-4">
                  Iniciar Sesión
                </h3>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label">
                      Correo
                    </label>

                    <input
                      type="email"
                      name="email"
                      className={`form-control form-control-lg ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      placeholder="correo@ejemplo.com"
                      value={form.email}
                      onChange={handleChange}
                    />

                    {errors.email && (
                      <div className="invalid-feedback">
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="mb-2">
                    <label className="form-label">
                      Contraseña
                    </label>

                    <input
                      type="password"
                      name="password"
                      className={`form-control form-control-lg ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={handleChange}
                    />

                    {errors.password && (
                      <div className="invalid-feedback">
                        {errors.password}
                      </div>
                    )}
                  </div>

                  <div className="text-end mb-4">
                    <button
                      type="button"
                      className="btn btn-link text-decoration-none p-0"
                      onClick={() => {
                        setVista("recuperar");
                        setErrors({});
                      }}
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>

                  <button className="btn btn-primary btn-lg w-100 shadow-sm">
                    Entrar
                  </button>
                </form>
              </>
            )}

            {/* RECUPERAR */}
            {vista === "recuperar" && (
              <>
                <h3 className="fw-semibold mb-2">
                  Recuperar contraseña
                </h3>

                <p className="text-muted small mb-4">
                  Ingresa tu correo y enviaremos una
                  contraseña temporal.
                </p>

                {mensajeOk ? (
                  <>
                    <div className="alert alert-success">
                      {mensajeOk}
                    </div>

                    <button
                      className="btn btn-outline-primary w-100"
                      onClick={() => {
                        setVista("login");
                        setMensajeOk("");
                        setMailRecuperar("");
                      }}
                    >
                      Volver al inicio de sesión
                    </button>
                  </>
                ) : (
                  <form onSubmit={handleRecuperar}>

                    {errorRecuperar && (
                      <div className="alert alert-danger">
                        {errorRecuperar}
                      </div>
                    )}

                    <div className="mb-3">
                      <label className="form-label">
                        Correo
                      </label>

                      <input
                        type="email"
                        className="form-control form-control-lg"
                        placeholder="tu@correo.cl"
                        value={mailRecuperar}
                        onChange={(e) =>
                          setMailRecuperar(e.target.value)
                        }
                      />
                    </div>

                    <button
                      className="btn btn-primary btn-lg w-100 mb-3"
                      disabled={recuperando}
                    >
                      {recuperando ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-envelope me-2"></i>
                          Enviar contraseña temporal
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-link w-100 text-decoration-none"
                      onClick={() => {
                        setVista("login");
                        setErrorRecuperar("");
                      }}
                    >
                      ← Volver
                    </button>
                  </form>
                )}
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