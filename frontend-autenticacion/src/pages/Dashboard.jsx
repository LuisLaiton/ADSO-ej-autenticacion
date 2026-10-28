import { useAuth } from '../context/AuthContext';

function Dashboard() {
    const { usuario } = useAuth();

    return (
        <div className="container py-5">

            <h2 className="mb-4">
                Panel de control
            </h2>

            <div className="card shadow-sm">
                <div className="card-body">

                    <h4 className="mb-3">
                        Información del usuario
                    </h4>
                    <p>
                        <strong>ID:</strong> {usuario.id}
                    </p>
                    <p>
                        <strong>Usuario:</strong> {usuario.usuario}
                    </p>
                    <p>
                        <strong>Rol:</strong> {usuario.rol}
                    </p>

                </div>
            </div>

            <div className="alert alert-primary mt-4">
                Bienvenido al sistema de gestión de aprendices.
            </div>

        </div>
    );
}

export default Dashboard;