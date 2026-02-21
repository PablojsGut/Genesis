import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SeleccionarSucursal from './pages/SeleccionarSucursal';
import Empleados from './pages/Empleados';
import FormularioEmpleado from './pages/FormularioEmpleado';
import CalendarioMes from './pages/CalendarioMes';
import TurnosDia from './pages/TurnosDia';
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <Router>
      <Navbar
        brand="Genesis"
        brandImage="/img/Genesis.png"
      />
      <div className="container mt-5">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Crear horarios */}
          <Route path="/crear+horarios" element={<SeleccionarSucursal modo="crear" />} />
          <Route path="/crear+horarios/:sucursal" element={<CalendarioMes modo="crear" />} />
          <Route path="/crear+horarios/:sucursal/turnos/:fecha" element={<TurnosDia />} />

          {/* Ver horarios */}

          {/* Horas libro */}
          <Route path="/horas+libro" element={<SeleccionarSucursal modo="libro" />} />
          
          {/* Empleados */}
          <Route path="/empleados" element={<Empleados />} />
          <Route path="/formulario_empleado" element={<FormularioEmpleado />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
