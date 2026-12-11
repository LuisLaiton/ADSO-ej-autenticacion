# ADSO - Pruebas de software

Rama: `testing`

Esta rama contiene los archivos y configuraciones utilizados para realizar pruebas de software sobre el proyecto **ADSO - Ejercicio de autenticación**, una aplicación didáctica desarrollada con React, Node.js, Express y MySQL.

El propósito de esta rama es verificar el comportamiento de los componentes de autenticación, la integración entre el frontend y el backend, el funcionamiento de los principales escenarios de usuario y el rendimiento del endpoint de inicio de sesión.

Las pruebas se desarrollan utilizando herramientas de automatización para obtener resultados verificables y facilitar la identificación de posibles errores.

## Objetivos de las pruebas

- Verificar el funcionamiento de operaciones específicas relacionadas con la autenticación.
- Comprobar la integración entre Express, los controladores, MySQL, bcrypt y JWT.
- Validar los principales flujos de navegación e interacción del usuario en el frontend.
- Evaluar el comportamiento del endpoint de autenticación ante solicitudes concurrentes.
- Registrar los resultados obtenidos durante la ejecución de los escenarios de prueba.

## Tecnologías y herramientas

| Herramienta | Propósito |
|---|---|
| Jest | Ejecución de pruebas unitarias y organización de casos de prueba. |
| Supertest | Simulación de solicitudes HTTP para pruebas de integración. |
| Playwright | Automatización de pruebas funcionales en el navegador. |
| k6 | Ejecución de pruebas de rendimiento y carga. |
| MySQL | Base de datos utilizada durante las pruebas de integración. |
| Node.js y Express | Entorno de ejecución y API sometida a pruebas. |
| React y Vite | Aplicación frontend sometida a pruebas funcionales. |

## Tipos de pruebas implementadas

### 1. Pruebas unitarias

**Herramienta:** Jest.

Estas pruebas verifican el comportamiento de operaciones específicas relacionadas con el manejo de contraseñas mediante la biblioteca bcrypt.

Se evalúan los siguientes escenarios:

- Generación de un hash a partir de una contraseña.
- Comprobación de una contraseña correcta frente a un hash.
- Rechazo de una contraseña incorrecta.

**Ubicación:** `api-autenticacion/test/`

Archivo principal: `auth.test.js`.

**Ejecución:**

```bash
cd api-autenticacion
npm test
```

### 2. Pruebas de integración

**Herramientas:** Jest y Supertest.

Estas pruebas verifican la interacción entre los diferentes componentes del backend, incluyendo las rutas de Express, los controladores, los middlewares, la conexión con MySQL y los mecanismos de autenticación.

Se evalúan los siguientes escenarios:

- Disponibilidad de la ruta principal de la API.
- Inicio de sesión con credenciales correctas.
- Rechazo de credenciales incorrectas.
- Bloqueo del acceso al perfil cuando no se proporciona un token.
- Consulta del perfil utilizando un token JWT válido.

**Ubicación:** `api-autenticacion/test/`

Archivo principal: `auth.integration.test.js`.

**Ejecución:**

```bash
cd api-autenticacion
npm test
```

**Configuración:** las pruebas utilizan un archivo `.env.test` para establecer las variables de entorno y conectarse a una base de datos independiente de la utilizada en el entorno habitual de desarrollo.

### 3. Pruebas funcionales

**Herramienta:** Playwright.

Estas pruebas automatizan interacciones en el navegador para comprobar el comportamiento de la aplicación desde la perspectiva del usuario.

Se evalúan los siguientes escenarios:

- Acceso a la página de inicio de sesión.
- Ingreso de credenciales en el formulario.
- Envío del formulario de autenticación.
- Validación del inicio de sesión exitoso.
- Rechazo de credenciales incorrectas.
- Restricción de navegación hacia páginas protegidas cuando no existe autenticación.

**Ubicación:** `frontend-autenticacion/tests/`

Archivos de prueba:

- `login.spec.js`
- `autenticacion.spec.js`
- `rutas-protegidas.spec.js`

**Configuración:** `frontend-autenticacion/playwright.config.js`.

**Ejecución:**

Primero, iniciar el frontend:

```bash
cd frontend-autenticacion
npm run dev
```

En otra terminal, ejecutar las pruebas:

```bash
cd frontend-autenticacion
npx playwright test
```

Para visualizar la ejecución en el navegador:

```bash
npx playwright test --headed
```

### 4. Pruebas de rendimiento

**Herramienta:** k6.

Estas pruebas evalúan el comportamiento del endpoint de autenticación del backend ante múltiples solicitudes HTTP realizadas por usuarios virtuales.

El escenario implementado consiste en enviar solicitudes `POST` al endpoint `/api/login`, utilizando las credenciales de un usuario de prueba.

Se verifica:

- Código de respuesta HTTP.
- Tiempo de respuesta de las solicitudes.
- Presencia del token JWT en la respuesta.
- Comportamiento del endpoint durante la ejecución concurrente.

**Ubicación:** `pruebas_rendimiento/login-load.js`.

**Configuración del escenario:**

| Parámetro | Valor |
|---|---|
| Usuarios virtuales (VUs) | 5 |
| Duración | 20 segundos |
| Pausa entre iteraciones | 1 segundo |
| Endpoint evaluado | `POST /api/login` |
| Tiempo de respuesta esperado | Inferior a 1000 ms |

El umbral de tiempo corresponde a un criterio definido para este ejercicio y no constituye un estándar universal de rendimiento.

**Ejecución:**

Primero, iniciar el backend:

```bash
cd api-autenticacion
npm run dev
```

Después, desde la raíz del repositorio:

```bash
k6 run pruebas_rendimiento/login-load.js
```

Las credenciales utilizadas deben corresponder a un usuario de prueba existente en la base de datos.

## Estructura de la rama

La organización de los archivos relacionados con las pruebas es la siguiente:

```text
ADSO-ej-autenticacion/
│
├── api-autenticacion/
│   ├── src/
│   └── test/
│       ├── auth.test.js
│       ├── auth.integration.test.js
│       └── ejemplo.test.js
│
├── frontend-autenticacion/
│   ├── src/
│   ├── tests/
│   │   ├── login.spec.js
│   │   ├── autenticacion.spec.js
│   │   └── rutas-protegidas.spec.js
│   │
│   └── playwright.config.js
│
├── pruebas_rendimiento/
│   └── login-load.js
│
└── README.md
```

## Consideraciones para la ejecución

- Instalar las dependencias del backend y del frontend antes de ejecutar las pruebas.
- Mantener MySQL en funcionamiento para las pruebas de integración.
- Utilizar una base de datos exclusiva para las pruebas, evitando modificar información real.
- Verificar que el backend y el frontend estén disponibles cuando se ejecuten las pruebas funcionales.
- Utilizar credenciales de prueba para los escenarios de autenticación y rendimiento.
- Ejecutar las pruebas de rendimiento únicamente sobre entornos propios o autorizados.
- No almacenar contraseñas reales, tokens JWT ni credenciales sensibles en los archivos del repositorio.

## Resultados

Las pruebas realizadas permiten evaluar cuatro aspectos del proyecto:

1. **Funcionamiento interno:** validación de operaciones específicas mediante pruebas unitarias.
2. **Integración:** verificación de la comunicación entre los componentes del backend y la base de datos.
3. **Comportamiento funcional:** comprobación de los flujos de autenticación y navegación desde el frontend.
4. **Rendimiento:** evaluación del tiempo de respuesta y comportamiento del endpoint de inicio de sesión ante solicitudes concurrentes.

Los resultados y evidencias de cada ejecución deben registrarse en los formatos de seguimiento y en el reporte consolidado de pruebas correspondiente.

## Propósito de la rama

La rama `testing` permite mantener separados los archivos y configuraciones utilizados para verificar el funcionamiento del proyecto, sin intervenir directamente en la rama de desarrollo.

Su contenido sirve como soporte para documentar los escenarios de prueba, reproducir las ejecuciones y analizar los resultados obtenidos durante el proceso de verificación del software.