import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from "./context/AuthContext";
import './App.css'; // Vite lo empaqueta en el CSS con hash (antes solo lo cargaba main.css vía /src/, roto en prod)

import Navbar from './components/Navbar';
import ProtectedRoute from "./components/ProtectedRoute";
import PageLoader from "./components/PageLoader";

// Carga perezosa por ruta: cada página se compila en su propio chunk y solo
// se descarga cuando se visita, en vez de ir todas en el bundle inicial.
const Login = lazy(() => import('./pages/Login'));
const Home = lazy(() => import('./pages/Home'));
const SeleccionarSucursal = lazy(() => import('./pages/SeleccionarSucursal'));
const Empleados = lazy(() => import('./pages/Empleados'));
const FormularioEmpleado = lazy(() => import('./pages/FormularioEmpleado'));
const CalendarioMes = lazy(() => import('./pages/CalendarioMes'));
const TurnosDia = lazy(() => import('./pages/TurnosDia'));
const SeleccionarSemana = lazy(() => import('./pages/SeleccionarSemana'));
const VerHorarios = lazy(() => import('./pages/VerHorarios'));
const GestionSucursales = lazy(() => import('./pages/GestionSucursales'));
const GestionCuentas = lazy(() => import('./pages/GestionCuentas'));
const MiCuenta = lazy(() => import('./pages/MiCuenta'));
const ImportarRegistros = lazy(() => import('./pages/ImportarRegistros'));
const Cobros = lazy(() => import('./pages/Cobros'));
const AdministrarReglasTurnos = lazy(() => import('./pages/AdministrarReglasTurnos'));
const Tutorial = lazy(() => import('./pages/Tutorial'));

function AppContent() {
  // El cierre de sesión por expiración/invalidez ya no se sondea decodificando
  // el token (imposible con cookie httpOnly): lo dispara el AuthContext cuando
  // un request responde 401/403.
  const location = useLocation();

  const hideNavbar = location.pathname === "/login";

  return (
    <>
      {!hideNavbar && (
        <Navbar />
      )}

      <div className={hideNavbar ? "" : "container mt-5"}>
        <Suspense fallback={<PageLoader />}>
        <Routes>

          {/* Pública */}
          <Route path="/login" element={<Login />} />

          {/* Privadas */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="crear" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios/:sucursal"
            element={
              <ProtectedRoute>
                <CalendarioMes modo="crear" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios/:sucursal/turnos/:fecha"
            element={
              <ProtectedRoute>
                <TurnosDia />
              </ProtectedRoute>
            }
          />

          <Route
            path="/horas+libro"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="libro" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/empleados"
            element={
              <ProtectedRoute>
                <Empleados />
              </ProtectedRoute>
            }
          />

          <Route
            path="/formulario_empleado"
            element={
              <ProtectedRoute>
                <FormularioEmpleado />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ver+horarios"
            element={
              <ProtectedRoute>
                <SeleccionarSemana />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ver+horarios/:rango"
            element={
              <ProtectedRoute>
                <VerHorarios />
              </ProtectedRoute>
            }
          />

          <Route
            path="/horas+libro/:sucursal"
            element={
              <ProtectedRoute>
                <CalendarioMes modo="libro" />
              </ProtectedRoute>
            }
          />

          {/* 🔐 Solo Admin (rol 1) */}
          <Route
            path="/sucursales"
            element={
              <ProtectedRoute roles={[1]}>
                <GestionSucursales />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cuentas"
            element={
              <ProtectedRoute roles={[1]}>
                <GestionCuentas />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cobros"
            element={
              <ProtectedRoute>
                <Cobros />
              </ProtectedRoute>
            }
          />


          <Route
            path="/mi-cuenta"
            element={
              <ProtectedRoute>
                <MiCuenta />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registrar+horas+huellero"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="huellero" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registrar+horas+huellero/:sucursal"
            element={
              <ProtectedRoute>
                <ImportarRegistros />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/reglas-turno" 
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="reglas" />
              </ProtectedRoute>
            } 
          />

          <Route
            path="/reglas-turno/:nombreSucursal"
            element={
              <ProtectedRoute>
                <AdministrarReglasTurnos />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tutorial"
            element={
              <ProtectedRoute>
                <Tutorial />
              </ProtectedRoute>
            }
          />

        </Routes>
        </Suspense>
      </div>
    </>
  );
}

function App() {
  return (
    // basename = base de Vite (/genesis-app-web/). Sin esto, los navigate/Link
    // apuntan a la raíz del dominio (/empleados) en vez de a la subcarpeta.
    <Router basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;