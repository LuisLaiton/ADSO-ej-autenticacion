import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Login from './pages/Login';
import Registro from './pages/Registro';
import Dashboard from './pages/Dashboard';
import Aprendices from './pages/Aprendices';
import Notas from './pages/Notas';

function Aplicacion() {
  const { usuario, cargando, recuperarSesion } = useAuth();

  useEffect(() => {
    recuperarSesion();
  }, []);

  if (cargando) {
    return (
      <div className="container py-5 text-center">
        Cargando aplicación...
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to={usuario ? '/dashboard' : '/login'} replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/registro" element={<Registro />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route element={<ProtectedRoute soloAdmin />}>
          <Route path="/admin/aprendices" element={<Aprendices />} />

          <Route path="/admin/notas" element={<Notas />} />
        </Route>

        <Route path="*" element={
          <div className="container py-5">
            <h2>Página no encontrada</h2>
            <p>La ruta solicitada no existe.</p>
          </div>
        }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Aplicacion />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;