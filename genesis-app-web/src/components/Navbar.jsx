import React, { useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import navbarData from "../assets/navbar.json";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ menu = navbarData }) => {

  const navigate = useNavigate();
  const collapseRef = useRef(null);

  // 🔐 Rol y datos de usuario: desde el AuthContext (fuente de verdad = backend).
  const { rol, usuario, logout } = useAuth();

  // 🔥 Filtrar menú según rol
  let filteredMenu = menu;

  if (rol !== 1) {
    filteredMenu = menu.filter(item => item.label !== "Administración");
  }

  // Los <Link> de react-router no disparan el collapse de Bootstrap (no hay
  // reload de página): sin esto, el menú se queda abierto tras navegar en
  // mobile. No hace nada en desktop (ahí el navbar-collapse queda siempre
  // visible por CSS, .hide() no tiene efecto visual).
  const closeMenu = () => {
    const el = collapseRef.current;
    if (!el) return;
    window.bootstrap?.Collapse?.getOrCreateInstance(el, { toggle: false }).hide();
  };

  const handleLogout = async () => {
    closeMenu();
    await logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-light shadow-sm">
      <div className="container-fluid">

        {/* BRAND */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center text-truncate"
          to="/"
          style={{ maxWidth: "70vw" }}
          onClick={closeMenu}
        >
          <img
            src={`${import.meta.env.BASE_URL}icons/Genesis-logo.ico`}
            alt="Genesis"
            width={28}
            height={28}
            className="me-2 flex-shrink-0"
          />
          <span className="text-truncate">
            {usuario && usuario.local_nombre
              ? `Genesis: ${usuario.local_nombre}`
              : "Genesis"}
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown" ref={collapseRef}>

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
                        <Link className="dropdown-item" to={subItem.href} onClick={closeMenu}>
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
                    onClick={closeMenu}
                  >
                    {item.icon && <i className={`bi ${item.icon} text-secondary me-1`}></i>}
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* 👤 CUENTA DERECHA */}
          {usuario && (
            <ul className="navbar-nav ms-auto align-items-lg-center mt-2 mt-lg-0">

              {/* 👤 Perfil */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  title={`${usuario.nombre} ${usuario.apellido}`}
                >
                  <i className="bi bi-person-circle fs-4 flex-shrink-0"></i>
                  {/* Nombre/rol: solo en mobile (el menú colapsado no tiene
                      el tooltip del ícono como pista de quién es la cuenta).
                      En desktop se mantiene el ícono solo, como estaba. */}
                  <span className="d-lg-none text-truncate">
                    <span className="d-block fw-semibold text-truncate" style={{ lineHeight: 1.15 }}>
                      {usuario.nombre} {usuario.apellido}
                    </span>
                    <small className="d-block text-muted text-capitalize" style={{ lineHeight: 1 }}>
                      {usuario.rol_nombre}
                    </small>
                  </span>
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
                      <Link className="dropdown-item" to="/cobros" onClick={closeMenu}>
                        <i className="bi bi-receipt me-2"></i>Cobros
                      </Link>
                    </li>
                  )}

                  <li>
                    <Link className="dropdown-item" to="/mi-cuenta" onClick={closeMenu}>
                      <i className="bi bi-person-vcard me-2"></i>Mi cuenta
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