// Prueba unitaria de la función que valida las credenciales
const { validarCredenciales } = require('../server/services/authService');

describe('validarCredenciales()', () => {
  test('acepta las credenciales correctas', () => {
    expect(validarCredenciales('Operario', 'Caliventas').ok).toBe(true);
  });

  test('rechaza credenciales incorrectas con estado 401', () => {
    const r = validarCredenciales('Operario', '12345');
    expect(r.ok).toBe(false);
    expect(r.status).toBe(401);
  });

  test('rechaza datos vacíos con estado 400', () => {
    expect(validarCredenciales('', '').status).toBe(400);
    expect(validarCredenciales(undefined, undefined).status).toBe(400);
  });
});
