const bcrypt = require('bcrypt');

describe('Pruebas unitarias de autenticación', () => {

    let passwordHash;

    beforeAll(async () => {
        passwordHash = await bcrypt.hash('Clave12345', 10);
    });

    test('Debe generar un hash diferente a la contraseña original', () => {
        expect(passwordHash).not.toBe('Clave12345');
    });

    test('Debe validar una contraseña correcta', async () => {
        const resultado = await bcrypt.compare(
            'Clave12345',
            passwordHash
        );

        expect(resultado).toBe(true);
    });

    test('Debe rechazar una contraseña incorrecta', async () => {
        const resultado = await bcrypt.compare(
            'ClaveIncorrecta',
            passwordHash
        );

        expect(resultado).toBe(false);
    });

});