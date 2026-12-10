// Pruebas de la regla de negocio: máximo 3 boletas por cédula
const request = require('supertest');
const app = require('../server/app');
const comprasService = require('../server/services/comprasService');

const base = {
  nombre: 'Juan',
  apellido: 'Pérez',
  cedula: '1144123456',
  eventoId: 'EV01',
  metodoPago: 'Tarjeta débito',
};

beforeEach(() => comprasService.reiniciar());

describe('POST /api/compras', () => {
  test('registra una compra válida', async () => {
    const res = await request(app).post('/api/compras').send({ ...base, cantidad: 2 });
    expect(res.status).toBe(201);
    expect(res.body.compra.total).toBe(360000);
  });

  test('no permite más de 3 boletas en una sola compra', async () => {
    const res = await request(app).post('/api/compras').send({ ...base, cantidad: 4 });
    expect(res.status).toBe(400);
  });

  test('no permite superar 3 boletas acumuladas por la misma cédula', async () => {
    await request(app).post('/api/compras').send({ ...base, cantidad: 2 });
    const res = await request(app).post('/api/compras').send({ ...base, cantidad: 2, eventoId: 'EV02' });
    expect(res.status).toBe(409);
    expect(res.body.errores[0]).toMatch(/Solo puede comprar 1 más/);
  });

  test('rechaza método de pago no permitido', async () => {
    const res = await request(app).post('/api/compras').send({ ...base, cantidad: 1, metodoPago: 'Efectivo' });
    expect(res.status).toBe(400);
  });
});
