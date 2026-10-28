# Frontend - Gestión de aprendices

Interfaz construida con React, Vite y Bootstrap para consumir la API de autenticación del proyecto `ADSO-ej-autenticacion`.

## Tecnologías

- React
- Vite
- React Router DOM
- Bootstrap
- JavaScript
- Fetch API

## Requisitos

- Node.js y npm.
- Backend ejecutándose y accesible.
- API configurada para permitir las solicitudes del frontend mediante CORS cuando sea necesario.

## Instalación

Desde esta carpeta, ejecute:

```bash
npm install
```

Cree un archivo `.env` en la raíz de `frontend-autenticacion`:

```env
VITE_API_URL=http://localhost:3000
```

Cambie la dirección si la API se ejecuta en otro host o puerto. Reinicie Vite después de modificar el archivo `.env`.

Inicie el entorno de desarrollo:

```bash
npm run dev
```

Abra la dirección que Vite muestre en la terminal.

## Estructura prevista

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   ├── Registro.jsx
│   ├── Dashboard.jsx
│   ├── Aprendices.jsx
│   └── Notas.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## Páginas y componentes

| Archivo | Responsabilidad |
|---|---|
| `Login.jsx` | Presentar el formulario de inicio de sesión |
| `Registro.jsx` | Enviar los datos de registro a la API |
| `Dashboard.jsx` | Mostrar la información del usuario autenticado |
| `Aprendices.jsx` | Consultar y presentar el listado de usuarios para administradores |
| `Notas.jsx` | Vista destinada a la gestión de notas; requiere que el módulo correspondiente esté implementado en el backend |
| `Navbar.jsx` | Mostrar navegación y acciones según el estado de sesión |
| `ProtectedRoute.jsx` | Restringir la navegación en el frontend según autenticación y rol |
| `AuthContext.jsx` | Compartir el usuario y las operaciones de autenticación entre componentes |
| `api.js` | Centralizar las solicitudes HTTP y el envío del token |
| `App.jsx` | Configurar las rutas de la aplicación |
| `main.jsx` | Punto de entrada de React e importación de Bootstrap |

## Navegación

Las rutas previstas son:

| Ruta | Acceso |
|---|---|
| `/login` | Público |
| `/registro` | Público |
| `/dashboard` | Usuario autenticado |
| `/admin/aprendices` | Usuario autenticado con rol `admin` |
| `/admin/notas` | Usuario autenticado con rol `admin` |

La protección de rutas en React mejora la experiencia de navegación, pero **no sustituye la autorización del backend**. Las solicitudes administrativas deben ser validadas también en la API.

## Comunicación con la API

El archivo `services/api.js` centraliza las solicitudes. Para un endpoint protegido, el frontend envía el token en el encabezado:

```http
Authorization: Bearer <token>
```

El token se guarda en `sessionStorage` en la implementación didáctica actual. Este almacenamiento es accesible desde JavaScript y tiene riesgos si existe una vulnerabilidad XSS; antes de desplegar la aplicación en producción, se debe revisar la estrategia de sesión y almacenamiento de credenciales.

La API debe responder con JSON y utilizar códigos HTTP apropiados, por ejemplo:

- `200 OK`: operación correcta.
- `201 Created`: recurso creado.
- `400 Bad Request`: datos inválidos.
- `401 Unauthorized`: autenticación ausente o inválida.
- `403 Forbidden`: usuario autenticado sin permisos.
- `500 Internal Server Error`: error inesperado del servidor.

## Contrato esperado de la API

El frontend desarrollado en clase espera, como referencia, estos endpoints:

```text
POST /api/registro
POST /api/login
GET  /api/perfil
GET  /api/usuarios
```

El login debe devolver un campo `token`. La consulta del perfil debe devolver un objeto `usuario` con, al menos, `id`, `usuario` y `rol`. El listado de usuarios debe devolver un arreglo en `usuarios`.

Si el backend utiliza nombres o estructuras diferentes, adapte el frontend al contrato real de la API.

## Diseño

Bootstrap se utiliza para formularios, tarjetas, botones, alertas y tablas. Los estilos pueden modificarse en `src/index.css` sin alterar la lógica de comunicación con el backend.

## Pruebas manuales

1. Abra `/registro` y cree una cuenta de prueba.
2. Inicie sesión desde `/login`.
3. Compruebe que se abra el panel.
4. Verifique que un aprendiz no pueda navegar a páginas administrativas.
5. Inicie sesión con una cuenta administradora y consulte el listado de usuarios.
6. Pruebe el cierre de sesión.
7. Intente abrir una ruta protegida después de cerrar sesión.

Para validar la seguridad, realice también pruebas directas en Postman: la API debe rechazar las operaciones no autorizadas aunque el usuario intente invocarlas sin utilizar la interfaz.

## Scripts disponibles

Los comandos disponibles dependen de `package.json`. En un proyecto Vite estándar se utilizan:

```bash
npm run dev
npm run build
npm run preview
```

- `dev`: inicia el servidor de desarrollo.
- `build`: genera la versión de producción.
- `preview`: permite previsualizar la compilación localmente.
