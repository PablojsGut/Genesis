import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postLogin, postRecuperarContrasena } from "../utils/apis/api-app/post";

function Login() {
  const navigate  = useNavigate();
  const [vista, setVista] = useState("login"); // "login" | "recuperar"

  // ── Login ──────────────────────────────────────────────────────────
  const [form, setForm]     = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.email.trim())    err.email    = "Debe ingresar un correo";
    if (!form.password)        err.password = "Debe ingresar contraseña";
    else if (form.password.length < 8 || form.password.length > 15)
      err.password = "La contraseña debe tener entre 8 y 15 caracteres";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      const response = await postLogin(form.email, form.password);
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.usuario));
      navigate("/");
    } catch {
      setErrors({ general: "Correo o contraseña incorrectos" });
    }
  };

  // ── Recuperar ──────────────────────────────────────────────────────
  const [mailRecuperar, setMailRecuperar] = useState("");
  const [recuperando, setRecuperando]     = useState(false);
  const [mensajeOk, setMensajeOk]         = useState("");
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
      setErrorRecuperar("No se pudo enviar el correo. Intenta más tarde.");
    } finally {
      setRecuperando(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow">

          {/* ── LOGIN ─────────────────────────────────────────────── */}
          {vista === "login" && (
            <div className="card-body">
              {errors.general && (
                <div className="alert alert-danger">{errors.general}</div>
              )}
              <h3 className="text-center mb-4">Iniciar Sesión</h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Correo</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <div className="mb-1">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    name="password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    value={form.password}
                    onChange={handleChange}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>

                {/* 🔹 Link olvidé contraseña */}
                <div className="text-end mb-3">
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none"
                    onClick={() => { setVista("recuperar"); setErrors({}); }}
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                <button className="btn btn-primary w-100">Entrar</button>
              </form>
            </div>
          )}

          {/* ── RECUPERAR ─────────────────────────────────────────── */}
          {vista === "recuperar" && (
            <div className="card-body">
              <h3 className="text-center mb-2">Recuperar contraseña</h3>
              <p className="text-muted text-center small mb-4">
                Ingresa tu correo y te enviaremos una contraseña temporal.
              </p>

              {mensajeOk ? (
                <>
                  <div className="alert alert-success text-center">
                    <i className="bi bi-envelope-check me-2"></i>
                    {mensajeOk}
                  </div>
                  <button
                    className="btn btn-outline-primary w-100"
                    onClick={() => { setVista("login"); setMensajeOk(""); setMailRecuperar(""); }}
                  >
                    Volver al inicio de sesión
                  </button>
                </>
              ) : (
                <form onSubmit={handleRecuperar}>
                  {errorRecuperar && (
                    <div className="alert alert-danger">{errorRecuperar}</div>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Correo</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="tu@correo.cl"
                      value={mailRecuperar}
                      onChange={(e) => setMailRecuperar(e.target.value)}
                    />
                  </div>

                  <button
                    className="btn btn-primary w-100 mb-2"
                    disabled={recuperando}
                  >
                    {recuperando
                      ? <><span className="spinner-border spinner-border-sm me-2" />Enviando...</>
                      : <><i className="bi bi-envelope me-2"></i>Enviar contraseña temporal</>
                    }
                  </button>

                  <button
                    type="button"
                    className="btn btn-link w-100 text-decoration-none"
                    onClick={() => { setVista("login"); setErrorRecuperar(""); }}
                  >
                    <i className="bi bi-arrow-left me-1"></i>Volver
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;