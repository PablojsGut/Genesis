import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postLogin } from "../utils/apis/api-app/post";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Debe ingresar un correo";
    }

    if (!form.password) {
      newErrors.password = "Debe ingresar contraseña";
    } else if (form.password.length < 8 || form.password.length > 15) {
      newErrors.password =
        "La contraseña debe tener entre 8 y 15 caracteres";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await postLogin(form.email, form.password);

        console.log("TIPO:", typeof response);
        console.log("RESPUESTA:", response);

        // ✅ Guardar token y usuario
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.usuario));

        navigate("/");

      } catch (error) {
        setErrors({
          general: "Correo o contraseña incorrectos"
        });
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow">
          {errors.general && (
            <div className="alert alert-danger">
              {errors.general}
            </div>
          )}
          <div className="card-body">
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
                  <div className="invalid-feedback">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  name="password"
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  value={form.password}
                  onChange={handleChange}
                />
                {errors.password && (
                  <div className="invalid-feedback">
                    {errors.password}
                  </div>
                )}
              </div>

              <button className="btn btn-primary w-100">
                Entrar
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;