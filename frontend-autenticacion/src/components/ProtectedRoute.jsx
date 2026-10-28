import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ soloAdmin = false }) {
    const { usuario, cargando } = useAuth();

    if (cargando) {
        return (
            <div className="container py-5 text-center">
                Verificando sesión...
            </div>
        );
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (soloAdmin && usuario.rol !== 'admin') {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;