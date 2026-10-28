const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(endpoint, opciones = {}) {
    const token = sessionStorage.getItem('token');

    const headers = {
        ...opciones.headers,
    };

    if (opciones.body) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...opciones,
        headers,
    });

    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        throw new Error(
            datos.mensaje || `Error HTTP ${respuesta.status}`
        );
    }

    return datos;
}