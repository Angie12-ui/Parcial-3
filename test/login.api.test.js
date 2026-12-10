// Prueba automática del LOGIN a nivel de API (servidor Node + Express)
const request = require('supertest');
const app = require('../server/app');

describe('POST /api/login', () => {
  test('con Usuario "Operario" y contraseña "Caliventas" responde 200 y ok=true', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ usuario: 'Operario', contrasena: 'Caliventas' });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test('con contraseña incorrecta responde 401', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ usuario: 'Operario', contrasena: 'otra' });

    expect(res.status).toBe(401);
    expect(res.body.ok).toBe(false);
    expect(res.body.mensaje).toMatch(/incorrectos/i);
  });

  test('con usuario incorrecto responde 401', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ usuario: 'Admin', contrasena: 'Caliventas' });

    expect(res.status).toBe(401);
  });

  test('distingue mayúsculas y minúsculas', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ usuario: 'operario', contrasena: 'caliventas' });

    expect(res.status).toBe(401);
  });

  test('con campos vacíos responde 400', async () => {
    const res = await request(app).post('/api/login').send({ usuario: '', contrasena: '' });

    expect(res.status).toBe(400);
    expect(res.body.mensaje).toMatch(/debe ingresar/i);
  });
});
