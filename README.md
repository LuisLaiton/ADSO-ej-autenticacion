# ADSO - Ejercicio de autenticación

Aplicación didáctica para practicar la construcción e integración de un frontend en React con una API REST desarrollada con Node.js, Express y MySQL.

El proyecto se trabaja de forma incremental en el contexto formativo de desarrollo de software. Su propósito es comprender cómo se relacionan los formularios, las solicitudes HTTP, la autenticación mediante JWT, el control de acceso por roles y la persistencia de datos.

## Arquitectura

El repositorio contiene dos aplicaciones independientes:

```text
ADSO-ej-autenticacion/
├── api-autenticacion/       # Backend: Node.js, Express y MySQL
├── frontend-autenticacion/  # Frontend: React, Vite y Bootstrap
└── README.md                # Documentación general
```

### Frontend

La interfaz permite iniciar sesión, registrar usuarios y consultar información de acuerdo con el rol autenticado. La navegación se organiza mediante React Router y el estado de autenticación se comparte mediante Context API.

### Backend

La API recibe y valida las solicitudes, consulta MySQL, verifica las contraseñas con bcrypt y utiliza JWT para proteger endpoints. Los middleware permiten validar el token y restringir operaciones según el rol.

## Funcionalidades

- Registro de usuarios.
- Inicio de sesión.
- Hash y verificación de contraseñas con bcrypt en el backend.
- Emisión y validación de tokens JWT.
- Consulta del perfil del usuario autenticado.
- Consulta del listado de usuarios para administradores.
- Navegación protegida en el frontend.
- Estructura preparada para ampliar el sistema con gestión de notas.

> **Estado de la gestión de notas:** la página de notas del frontend puede estar creada como vista provisional. El registro y la consulta de calificaciones solo estarán disponibles cuando se implemente y conecte el módulo correspondiente en el backend.

## Requisitos previos

- Node.js y npm instalados.
- MySQL instalado y en ejecución.
- Una base de datos creada para el proyecto.
- Git para el control de versiones.
- Postman para probar los endpoints.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/LuisLaiton/ADSO-ej-autenticacion
cd ADSO-ej-autenticacion
```

### 2. Configurar la base de datos

Revise el archivo `api-autenticacion/db.sql` contiene el script de creación de la base de datos y sus tablas. Ejecute el script en MySQL y confirme que la tabla de usuarios tenga los campos que espera el backend.

### 3. Configurar el backend

Entre a la carpeta:

```bash
cd api-autenticacion
npm install
```

Cree un archivo `.env` basándose en `.env.example`. Configure las variables que utiliza realmente el backend.

Inicie el servidor con el comando disponible en `package.json`. Si no existe un script de inicio, puede utilizar el comando correspondiente al punto de entrada del proyecto, por ejemplo:

```bash
node src/app.js
```

### 4. Configurar el frontend

Abra otra terminal y entre a:

```bash
cd frontend-autenticacion
npm install
```

Cree un archivo `.env` en la carpeta `frontend-autenticacion`:

```env
VITE_API_URL=
```

La variable `VITE_API_URL` indica la dirección base de la API. No almacene secretos del backend en variables `VITE_*`, ya que pueden quedar expuestos en el código del navegador.

Inicie React con:

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación.

## Flujo de autenticación

1. El usuario envía sus credenciales desde el frontend.
2. El backend busca la cuenta y verifica la contraseña con bcrypt.
3. Si las credenciales son correctas, el backend genera un JWT.
4. El frontend conserva el token durante la sesión y lo envía en solicitudes protegidas mediante el encabezado `Authorization: Bearer <token>`.
5. El middleware del backend verifica el token antes de permitir el acceso al endpoint.
6. Las operaciones administrativas también verifican el rol del usuario.

## Endpoints principales

Las rutas exactas dependen de cómo estén montados los routers en `src/app.js`. Con la configuración trabajada en clase, se espera una estructura similar a esta:

| Método | Endpoint | Propósito | Acceso |
|---|---|---|---|
| POST | `/api/registro` | Registrar una cuenta | Público, sujeto a validaciones |
| POST | `/api/login` | Iniciar sesión y obtener JWT | Público |
| GET | `/api/perfil` | Consultar el perfil autenticado | Token válido |
| GET | `/api/usuarios` | Consultar usuarios | Administrador |

Las rutas de notas deben documentarse aquí cuando sus endpoints estén implementados y conectados.

## Pruebas con Postman

Se recomienda probar, como mínimo:

- Registro correcto.
- Registro con datos inválidos o usuario existente.
- Inicio de sesión correcto.
- Inicio de sesión con contraseña incorrecta.
- Consulta de perfil sin token.
- Consulta de perfil con token válido.
- Acceso al listado de usuarios con rol administrador.
- Intento de acceso al listado con rol aprendiz.

Para cada prueba, registre el método HTTP, la URL, el cuerpo de la solicitud cuando corresponda, el código de respuesta y el JSON devuelto.