const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../../src/app');
const Order = require('../../src/models/order.model');
const { setupDb } = require('../setup/db');

setupDb();

async function createStoredOrder(status = 'recibido') {
  return Order.create({
    customerName: 'María',
    items: [{ name: 'Hamburguesa', quantity: 1, unitPriceCents: 1250 }],
    totalCents: 1250,
    status,
  });
}

const advance = (id, currentStatus = 'recibido') =>
  request(app).patch(`/api/orders/${id}/advance`).send({ currentStatus });

function expectApiError(response, status, code) {
  expect(response.status).toBe(status);
  expect(response.headers['content-type']).toMatch(/json/);
  expect(response.body).toEqual({
    success: false,
    error: {
      code,
      message: expect.any(String),
      details: [],
    },
  });
}

describe('PATCH /api/orders/:id/advance', () => {
  test('rechaza un ID con formato inválido', async () => {
    const response = await advance('id-invalido');

    expectApiError(response, 400, 'INVALID_ID');
  });

  test('responde 404 cuando el ID es válido pero el pedido no existe', async () => {
    const validMissingId = new mongoose.Types.ObjectId().toString();

    const response = await advance(validMissingId);

    expectApiError(response, 404, 'ORDER_NOT_FOUND');
  });

  test.each([
    ['recibido', 'en preparación'],
    ['en preparación', 'listo'],
    ['listo', 'entregado'],
  ])('avanza de %s a %s', async (currentStatus, expectedStatus) => {
    const order = await createStoredOrder(currentStatus);

    const response = await advance(order.id, currentStatus);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toEqual(
      expect.objectContaining({ id: order.id, status: expectedStatus })
    );
    expect((await Order.findById(order.id)).status).toBe(expectedStatus);
  });

  test('no permite avanzar un pedido que ya fue entregado', async () => {
    const order = await createStoredOrder('entregado');

    const response = await advance(order.id, 'entregado');

    expectApiError(response, 409, 'INVALID_STATE_TRANSITION');
    expect((await Order.findById(order.id)).status).toBe('entregado');
  });

  test('no permite saltear un estado informando uno distinto al almacenado', async () => {
    const order = await createStoredOrder('recibido');

    const response = await advance(order.id, 'en preparación');

    expectApiError(response, 409, 'INVALID_STATE_TRANSITION');
    expect((await Order.findById(order.id)).status).toBe('recibido');
  });

  test('dos avances simultáneos no pueden saltear un estado', async () => {
    const order = await createStoredOrder();

    const responses = await Promise.all([advance(order.id), advance(order.id)]);

    expect(responses.map((response) => response.status).sort()).toEqual([200, 409]);
    expect((await Order.findById(order.id)).status).toBe('en preparación');
  });
});
