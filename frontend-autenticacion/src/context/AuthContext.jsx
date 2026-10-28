import { createContext, useContext, useState, } from 'react';
import { apiFetch } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(false);

    const iniciarSesion = async (nombreUsuario, password) => {
        setCargando(true);

        try {
            const datos = await apiFetch('/api/login', {
                method: 'POST',
                body: JSON.stringify({
                    usuario: nombreUsuario,
                    password,
                }),
            });

            sessionStorage.setItem('token', datos.token);

            const perfil = await apiFetch('/api/perfil');

            setUsuario(perfil.usuario);

            return perfil.usuario;

        } catch (error) {
            sessionStorage.removeItem('token');
            setUsuario(null);

            throw error;

        } finally {
            setCargando(false);
        }
    };

    const cerrarSesion = () => {
        sessionStorage.removeItem('token');
        setUsuario(null);
    };

    const recuperarSesion = async () => {
        const token = sessionStorage.getItem('token');

        if (!token) {
            return;
        }

        setCargando(true);

        try {
            const perfil = await apiFetch('/api/perfil');
            setUsuario(perfil.usuario);

        } catch (error) {
            sessionStorage.removeItem('token');
            setUsuario(null);

        } finally {
            setCargando(false);
        }
    };

    return (
        <AuthContext.Provider
            value={{ usuario, cargando, iniciarSesion, cerrarSesion, recuperarSesion }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}