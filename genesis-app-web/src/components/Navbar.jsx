import React from "react";
import { useNavigate, Link } from "react-router-dom";
import navbarData from "../assets/navbar.json";
import { getTokenPayload } from "../utils/auth/getTokenPayload";

const Navbar = ({ menu = navbarData }) => {

  const navigate = useNavigate();

  // 🔐 Rol y local: SIEMPRE desde el JWT (firmado, no manipulable)
  const payload = getTokenPayload();
  const rol = payload?.rol;

  // 👇 Obtener usuario guardado en login (solo datos cosméticos)
  let usuario = null;

  try {
    const storedUser = localStorage.getItem("usuario");
    usuario = storedUser && storedUser !== "undefined"
      ? JSON.parse(storedUser)
      : null;
  } catch (error) {
    usuario = null;
  }

  // 🔥 Filtrar menú según rol del JWT
  let filteredMenu = menu;

  if (rol !== 1) {
    filteredMenu = menu.filter(item => item.label !== "Administración");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-light shadow-sm">
      <div className="container-fluid">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold" to="/">
          {usuario && usuario.local_nombre
            ? `Genesis: ${usuario.local_nombre}`
            : "Genesis"}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">

          {/* MENU IZQUIERDA */}
          <ul className="navbar-nav me-auto">
            {filteredMenu.map((item, idx) =>
              item.dropdown ? (
                <li className="nav-item dropdown" key={idx}>
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    {item.label}
                  </a>
                  <ul className="dropdown-menu">
                    {item.items.map((subItem, subIdx) => (
                      <li key={subIdx}>
                        <Link className="dropdown-item" to={subItem.href}>
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={idx}>
                  <Link
                    className={`nav-link${item.active ? " active" : ""}`}
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* 👤 CUENTA DERECHA */}
          {usuario && (
            <ul className="navbar-nav ms-auto d-flex flex-row align-items-center gap-2">

              {/* 👤 Perfil */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  title={`${usuario.nombre} ${usuario.apellido}`}
                >
                  <i className="bi bi-person-circle fs-4"></i>
                </a>

                <ul className="dropdown-menu dropdown-menu-end">
                  <li className="dropdown-item-text">
                    <div className="fw-bold">{usuario.nombre} {usuario.apellido}</div>
                    <small className="text-muted text-capitalize">{usuario.rol_nombre}</small>
                  </li>
                  <li><hr className="dropdown-divider" /></li>

                  {/* 👇 NUEVO: Cobros (solo admin) */}
                  {rol === 1 && (
                    <li>
                      <Link className="dropdown-item" to="/cobros">
                        <i className="bi bi-receipt me-2"></i>Cobros
                      </Link>
                    </li>
                  )}

                  <li>
                    <Link className="dropdown-item" to="/mi-cuenta">
                      <i className="bi bi-gear me-2"></i>Mi cuenta
                    </Link>
                  </li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
                    </button>
                  </li>
                </ul>
              </li>

            </ul>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;