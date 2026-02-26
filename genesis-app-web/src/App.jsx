import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Login from './pages/Login';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import SeleccionarSucursal from './pages/SeleccionarSucursal';
import Empleados from './pages/Empleados';
import FormularioEmpleado from './pages/FormularioEmpleado';
import CalendarioMes from './pages/CalendarioMes';
import TurnosDia from './pages/TurnosDia';
import "leaflet/dist/leaflet.css";

function AppContent() {
  const location = useLocation();

  // rutas donde NO mostrar navbar
  const hideNavbar = location.pathname === "/login";

  return (
    <>
      {!hideNavbar && (
        <Navbar
          brand="Genesis"
          brandImage="/img/Genesis.png"
        />
      )}

      <div className="container mt-5">
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Home />} />

          {/* Crear horarios */}
          <Route path="/crear+horarios" element={<SeleccionarSucursal modo="crear" />} />
          <Route path="/crear+horarios/:sucursal" element={<CalendarioMes modo="crear" />} />
          <Route path="/crear+horarios/:sucursal/turnos/:fecha" element={<TurnosDia />} />

          {/* Horas libro */}
          <Route path="/horas+libro" element={<SeleccionarSucursal modo="libro" />} />

          {/* Empleados */}
          <Route path="/empleados" element={<Empleados />} />
          <Route path="/formulario_empleado" element={<FormularioEmpleado />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
