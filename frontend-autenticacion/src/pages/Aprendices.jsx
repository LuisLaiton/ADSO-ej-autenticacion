import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

function Aprendices() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState('');

    useEffect(() => {
        const cargarUsuarios = async () => {
            try {
                const datos = await apiFetch('/api/usuarios');

                setUsuarios(datos.usuarios);

            } catch (error) {
                setMensaje(error.message);

            } finally {
                setCargando(false);
            }
        };

        cargarUsuarios();
    }, []);

    if (cargando) {
        return (
            <div className="container py-5">
                Cargando aprendices...
            </div>
        );
    }

    return (
        <div className="container py-5">

            <h2 className="mb-4">
                Gestión de aprendices
            </h2>

            {mensaje && (
                <div className="alert alert-danger">
                    {mensaje}
                </div>
            )}

            {!mensaje && (
                <div className="table-responsive">
                    <table className="table table-striped table-bordered">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Usuario</th>
                                <th>Rol</th>
                            </tr>
                        </thead>

                        <tbody>
                            {usuarios.map((usuario) => (
                                <tr key={usuario.id}>
                                    <td>{usuario.id}</td>
                                    <td>{usuario.usuario}</td>
                                    <td>{usuario.rol}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}

        </div>
    );
}

export default Aprendices;