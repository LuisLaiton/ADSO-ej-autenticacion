import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { usuario, cerrarSesion } = useAuth();
    const navigate = useNavigate();
    const manejarCierreSesion = () => {
        cerrarSesion();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/dashboard">
                    Gestión de aprendices
                </Link>

                <div className="navbar-nav me-auto">
                    {usuario && (
                        <NavLink className="nav-link" to="/dashboard">
                            Inicio
                        </NavLink>
                    )}
                    {usuario?.rol === 'admin' && (
                        <>
                            <NavLink className="nav-link" to="/admin/aprendices" >
                                Aprendices
                            </NavLink>

                            <NavLink className="nav-link" to="/admin/notas" >
                                Notas
                            </NavLink>
                        </>
                    )}
                </div>
                <div className="d-flex align-items-center gap-3">

                    {usuario && (
                        <>
                            <span className="text-white">
                                {usuario.usuario}
                            </span>

                            <button className="btn btn-outline-light btn-sm" onClick={manejarCierreSesion} >
                                Cerrar sesión
                            </button>
                        </>
                    )}

                    {!usuario && (
                        <Link className="btn btn-outline-light btn-sm" to="/login">
                            Iniciar sesión
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;