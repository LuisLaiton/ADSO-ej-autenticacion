import { useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import { apiFetch } from '../services/api';

function Registro() {
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [tipoMensaje, setTipoMensaje] = useState('');

    const navigate = useNavigate();

    const manejarRegistro = async (e) => {
        e.preventDefault();

        setMensaje('');

        try {
            await apiFetch('/api/registro', {
                method: 'POST',
                body: JSON.stringify({
                    usuario,
                    password,
                }),
            });

            setTipoMensaje('success');
            setMensaje('Usuario registrado correctamente.');

            setTimeout(() => {
                navigate('/login');
            }, 1000);

        } catch (error) {
            setTipoMensaje('danger');
            setMensaje(error.message);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow">
                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Crear cuenta
                            </h2>

                            <form onSubmit={manejarRegistro}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Usuario
                                    </label>

                                    <input type="text" className="form-control" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Contraseña
                                    </label>

                                    <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                                </div>

                                <button type="submit" className="btn btn-primary w-100" >
                                    Registrarse
                                </button>
                            </form>

                            {mensaje && (
                                <div className={`alert alert-${tipoMensaje} mt-4`}>
                                    {mensaje}
                                </div>
                            )}

                            <p className="text-center mt-3 mb-0">
                                ¿Ya tiene una cuenta?{' '}
                                <Link to="/login">
                                    Iniciar sesión
                                </Link>
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Registro;