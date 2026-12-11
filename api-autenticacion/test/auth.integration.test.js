const request = require('supertest');
const bcrypt = require('bcrypt');

const app = require('../src/app');
const db = require('../src/config/db');

const TEST_USER = 'usuario_supertest';
const TEST_PASSWORD = 'Clave12345';

beforeAll(async () => {

    await db.execute(
        'DELETE FROM usuarios WHERE usuario = ?',
        [TEST_USER]
    );

    const passwordHash = await bcrypt.hash(TEST_PASSWORD, 10);

    await db.execute(
        'INSERT INTO usuarios (usuario, password, rol) VALUES (?, ?, ?)',
        [TEST_USER, passwordHash, 'aprendiz']
    );

});

afterAll(async () => {

    await db.execute(
        'DELETE FROM usuarios WHERE usuario = ?',
        [TEST_USER]
    );

    await db.end();

});


test('GET / debe responder que la API funciona correctamente', async () => {

    const respuesta = await request(app).get('/');

    expect(respuesta.status).toBe(200);

    expect(respuesta.body.mensaje).toBe(
        'API funcionando correctamente'
    );

});


test('POST /api/login debe autenticar un usuario válido', async () => {

    const respuesta = await request(app)
        .post('/api/login')
        .send({
            usuario: TEST_USER,
            password: TEST_PASSWORD
        });

    expect(respuesta.status).toBe(200);

    expect(respuesta.body.token).toBeDefined();

    expect(respuesta.body.mensaje).toBe(
        'Autenticación satisfactoria'
    );

});


test('POST /api/login debe rechazar una contraseña incorrecta', async () => {

    const respuesta = await request(app)
        .post('/api/login')
        .send({
            usuario: TEST_USER,
            password: 'ClaveIncorrecta'
        });

    expect(respuesta.status).toBe(401);

    expect(respuesta.body.mensaje).toBe(
        'Error en la autenticación'
    );

});


test('GET /api/perfil debe rechazar solicitudes sin token', async () => {

    const respuesta = await request(app).get('/api/perfil');

    expect(respuesta.status).toBe(401);

});


test('GET /api/perfil debe permitir el acceso con un token válido', async () => {

    const loginRespuesta = await request(app)
        .post('/api/login')
        .send({
            usuario: TEST_USER,
            password: TEST_PASSWORD
        });

    const token = loginRespuesta.body.token;

    const respuesta = await request(app)
        .get('/api/perfil')
        .set('Authorization', `Bearer ${token}`);

    expect(respuesta.status).toBe(200);

    expect(respuesta.body.usuario.usuario).toBe(TEST_USER);

});