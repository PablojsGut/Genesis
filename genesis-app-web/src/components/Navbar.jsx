import React from 'react';
import navbarData from '../assets/navbar.json';

const Navbar = ({
  brand = 'Navbar',
  brandImage = null, // 👈 nueva prop
  menu = navbarData,
}) => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-light">
      <div className="container-fluid">
        {(brand || brandImage) && (
          <a className="navbar-brand d-flex align-items-center" href="/">
            {brandImage ? (
              <img
                src={brandImage}
                alt={brand}
                height="36"
                style={{ objectFit: 'contain' }}
                className="me-2"
              />
            ) : (
              brand
            )}
          </a>
        )}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">
            {menu.map((item, idx) =>
              item.dropdown ? (
                <li className="nav-item dropdown" key={idx}>
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {item.label}
                  </a>
                  <ul className="dropdown-menu">
                    {item.items.map((subItem, subIdx) => (
                      <li key={subIdx}>
                        <a className="dropdown-item" href={subItem.href}>
                          {subItem.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={idx}>
                  <a
                    className={`nav-link${item.active ? ' active' : ''}`}
                    href={item.href}
                    aria-current={item.active ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
