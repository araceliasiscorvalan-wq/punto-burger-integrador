const request = require('supertest');
const app = require('../../src/app');
const Order = require('../../src/models/order.model');
const { setupDb } = require('../setup/db');

setupDb();

const URL = '/api/orders';

function storedOrder(customerName, status, createdAt) {
  return {
    customerName,
    items: [{ name: 'Papas', quantity: 2, unitPriceCents: 450 }],
    totalCents: 900,
    status,
    createdAt: new Date(createdAt),
  };
}

describe('GET /api/orders', () => {
  test('devuelve un array vacío con el formato de éxito cuando no hay pedidos', async () => {
    const response = await request(app).get(URL);

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ success: true, data: [] });
  });

  test('devuelve todos los pedidos, incluido el entregado, del más reciente al más antiguo', async () => {
    await Order.collection.insertMany([
      storedOrder('Pedido más antiguo', 'recibido', '2026-12-01T10:00:00.000Z'),
      storedOrder('Pedido más reciente', 'listo', '2026-12-01T12:00:00.000Z'),
      storedOrder('Pedido entregado', 'entregado', '2026-12-01T11:00:00.000Z'),
    ]);

    const response = await request(app).get(URL);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.map((order) => order.customerName)).toEqual([
      'Pedido más reciente',
      'Pedido entregado',
      'Pedido más antiguo',
    ]);
    expect(response.body.data).toHaveLength(3);
    expect(response.body.data[1]).toEqual({
      id: expect.stringMatching(/^[0-9a-f]{24}$/),
      customerName: 'Pedido entregado',
      items: [{ name: 'Papas', quantity: 2, unitPrice: 4.5 }],
      total: 9,
      status: 'entregado',
      createdAt: '2026-12-01T11:00:00.000Z',
    });
  });
});
