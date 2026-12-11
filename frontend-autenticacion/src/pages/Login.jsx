import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext'; 

function Login() { 
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('');

  const { iniciarSesion, cargando } = useAuth(); 

  const navigate = useNavigate();

  const manejarLogin = async (e) => { 
    e.preventDefault(); 

    setMensaje('');

    try {
      const perfil = await iniciarSesion(usuario, password);

      setTipoMensaje('success');
      setMensaje('Autenticación satisfactoria.');

      navigate(
        perfil.rol === 'admin' ? '/admin/aprendices' : '/dashboard'
      );

    } catch (error) {
      setTipoMensaje('danger');
      setMensaje(error.message || 'Error en la autenticación');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body p-4">

              <h2 className="text-center mb-4">
                Iniciar sesión
              </h2>

              <form onSubmit={manejarLogin}>
                <div className="mb-3">
                  <label htmlFor="usuario" className="form-label">
                    Usuario
                  </label>

                  <input id="usuario" name="usuario" type="text" className="form-control" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Contraseña
                  </label>

                  <input id="password" name="password" type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={cargando} >
                  {cargando ? 'Ingresando...' : 'Iniciar sesión'}
                </button>
              </form>

              {mensaje && (
                <div className={`alert alert-${tipoMensaje} mt-4`}>
                  {mensaje}
                </div>
              )}

              <p className="text-center mt-3 mb-0">
                ¿No tiene una cuenta?{' '}
                <Link to="/registro">
                  Registrarse
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

	export default Login;