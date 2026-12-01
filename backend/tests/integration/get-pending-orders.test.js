const request = require('supertest');
const app = require('../../src/app');
const Order = require('../../src/models/order.model');
const { setupDb } = require('../setup/db');

setupDb();

const URL = '/api/orders/pending';

function storedOrder(customerName, status, createdAt) {
  return {
    customerName,
    items: [{ name: 'Hamburguesa', quantity: 1, unitPriceCents: 1250 }],
    totalCents: 1250,
    status,
    createdAt: new Date(createdAt),
  };
}

describe('GET /api/orders/pending', () => {
  test('devuelve un array vacío con el formato de éxito cuando no hay pedidos', async () => {
    const response = await request(app).get(URL);

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ success: true, data: [] });
  });

  test('devuelve solamente los pendientes, del más antiguo al más nuevo', async () => {
    await Order.collection.insertMany([
      storedOrder('Pedido listo', 'listo', '2026-12-01T12:00:00.000Z'),
      storedOrder('Pedido entregado', 'entregado', '2026-12-01T09:00:00.000Z'),
      storedOrder('Pedido recibido', 'recibido', '2026-12-01T10:00:00.000Z'),
      storedOrder('Pedido en preparación', 'en preparación', '2026-12-01T11:00:00.000Z'),
    ]);

    const response = await request(app).get(URL);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.map((order) => order.customerName)).toEqual([
      'Pedido recibido',
      'Pedido en preparación',
      'Pedido listo',
    ]);
    expect(response.body.data).toHaveLength(3);
    expect(response.body.data[0]).toEqual({
      id: expect.stringMatching(/^[0-9a-f]{24}$/),
      customerName: 'Pedido recibido',
      items: [{ name: 'Hamburguesa', quantity: 1, unitPrice: 12.5 }],
      total: 12.5,
      status: 'recibido',
      createdAt: '2026-12-01T10:00:00.000Z',
    });
  });
});
