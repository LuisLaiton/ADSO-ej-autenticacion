# Backend - API de autenticación

API REST construida con Node.js y Express para gestionar el registro, el inicio de sesión y el acceso a recursos protegidos. Utiliza MySQL para la persistencia, bcrypt para el tratamiento de contraseñas y JWT para la autenticación mediante tokens.

## Tecnologías

- Node.js
- Express
- MySQL
- `mysql2`
- `bcrypt`
- `jsonwebtoken`
- `dotenv`
- Postman para pruebas

> Los nombres exactos de las dependencias deben confirmarse en `package.json`.

## Requisitos

- Node.js y npm.
- MySQL en ejecución.
- Base de datos y tabla de usuarios creadas.
- Variables de entorno configuradas.

## Instalación

Desde la carpeta `api-autenticacion`, ejecutar:

```bash
npm install
```

Configure las variables de entorno en `.env`, de acuerdo con los nombres que utilice el proyecto. Un ejemplo habitual es:

```env
PORT=3000
DB_HOST=localhost
DB_USER=usuario_mysql
DB_PASSWORD=contraseña_mysql
DB_NAME=nombre_base_datos
JWT_SECRET=una_clave_larga_y_aleatoria
```

La configuración real de la conexión se encuentra en `src/config/`. Revise el archivo correspondiente y utilice exactamente los nombres de variables que lee el código.

## Ejecución

Utilice el script definido en `package.json`. Si el punto de entrada es `src/app.js` y no existe un script equivalente, ejecute:

```bash
node src/app.js
```

El servidor debe escuchar en el puerto configurado, por ejemplo `3000`.

## Estructura del proyecto

```text
api-autenticacion/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── auth.controller.js
│   ├── middleware/
│   │   ├── validarAuth.js
│   │   ├── auth.middleware.js
│   │   └── autorizarRol.js
│   ├── routes/
│   │   └── auth.routes.js
│   └── app.js
├── .env.example
├── db.sql
├── package.json
└── README.md
```

## Responsabilidades de las capas

### `config/`

Contiene la configuración y la conexión a MySQL.

### `controllers/`

Implementa la lógica de las operaciones, por ejemplo registrar un usuario, autenticar credenciales o consultar el perfil.

### `routes/`

Relaciona métodos y rutas HTTP con controladores y middleware.

### `middleware/`

Permite ejecutar comprobaciones antes de llegar al controlador:

- `validarAuth.js`: valida los datos de entrada, según su implementación.
- `auth.middleware.js`: verifica el token JWT.
- `autorizarRol.js`: comprueba si el usuario tiene el rol requerido.

### `app.js`

Configura Express, el análisis de JSON, las rutas y la escucha del servidor.

## Endpoints principales

Con la configuración trabajada en clase, se espera lo siguiente:

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/registro` | Registrar un usuario | Público, con validaciones |
| POST | `/api/login` | Verificar credenciales y emitir JWT | Público |
| GET | `/api/perfil` | Consultar el perfil del usuario autenticado | JWT válido |
| GET | `/api/usuarios` | Consultar el listado de usuarios | JWT válido y rol `admin` |

## Registro y bcrypt

El backend debe validar los datos recibidos y almacenar una representación hash de la contraseña, no la contraseña original.

Durante el inicio de sesión, `bcrypt.compare()` compara la contraseña recibida con el hash almacenado. Si la verificación falla, no debe emitirse un token.

La interfaz de React no debe generar el hash ni decidir si la autenticación fue correcta: esas responsabilidades pertenecen al servidor.

## Autenticación con JWT

Cuando las credenciales son correctas, el backend genera un JWT firmado mediante `jsonwebtoken`.

El cliente presenta el token en las solicitudes protegidas:

```http
Authorization: Bearer <token>
```

El middleware de autenticación:

1. Lee `req.headers.authorization`.
2. Comprueba que el esquema sea `Bearer`.
3. Extrae el token.
4. Lo verifica con `jwt.verify()` y la clave secreta del servidor.
5. Guarda en `req.usuario` los datos verificados que necesitan los siguientes middleware o controladores.
6. Llama a `next()` si la verificación es satisfactoria; de lo contrario, devuelve un error HTTP.

El token debe tener una expiración adecuada y la clave secreta debe mantenerse fuera del código fuente.

## Autenticación y autorización

Son conceptos diferentes:

- **Autenticación:** comprueba quién presenta la solicitud, por ejemplo mediante un JWT válido.
- **Autorización:** determina qué operaciones puede realizar ese usuario, por ejemplo consultar el listado administrativo.

## Base de datos

El archivo `db.sql` contiene el script de creación de la base de datos y las tablas. Revíselo antes de ejecutarlo y confirme que la estructura coincide con las consultas del controlador.

Para nuevas funcionalidades, como las calificaciones, se recomienda diseñar una tabla independiente relacionada con la tabla de usuarios mediante una clave foránea. El endpoint de notas debe documentarse cuando esté implementado.

## Pruebas con Postman

Pruebe como mínimo:

1. Registro correcto.
2. Registro con campos incompletos o usuario duplicado.
3. Login con credenciales correctas.
4. Login con contraseña incorrecta.
5. Consulta del perfil sin encabezado `Authorization`.
6. Consulta del perfil con token válido.
7. Consulta de usuarios con token de administrador.
8. Consulta de usuarios con token de aprendiz.
9. Consulta con token inválido o expirado.

En cada prueba registre el método, la URL, los encabezados, el cuerpo JSON cuando corresponda, el código HTTP y la respuesta obtenida.