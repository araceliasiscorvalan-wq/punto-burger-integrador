const request = require('supertest');
const app = require('../../src/app');
const Order = require('../../src/models/order.model');
const { setupDb } = require('../setup/db');

setupDb();

const URL = '/api/orders';

const validBody = (overrides = {}) => ({
  customerName: 'Ana Pérez',
  items: [
    { name: 'Hamburguesa', quantity: 2, unitPrice: 12.5 },
    { name: 'Gaseosa', quantity: 1, unitPrice: 3.1 },
  ],
  ...overrides,
});

const createOrder = (body) => request(app).post(URL).send(body);

async function expectValidationError(response, field) {
  expect(response.status).toBe(400);
  expect(response.headers['content-type']).toMatch(/json/);
  expect(response.body).toEqual({
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: expect.any(String),
      details: expect.arrayContaining([
        expect.objectContaining({ field, message: expect.any(String) }),
      ]),
    },
  });
  expect(await Order.collection.countDocuments()).toBe(0);
}

describe('POST /api/orders', () => {
  test('crea un pedido con estado recibido y el formato de éxito acordado', async () => {
    const response = await createOrder(validBody());

    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body.success).toBe(true);
    expect(response.body).not.toHaveProperty('error');
    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: expect.stringMatching(/^[0-9a-f]{24}$/),
        customerName: 'Ana Pérez',
        status: 'recibido',
        total: 28.1,
        createdAt: expect.any(String),
      }),
    );
  });

  test('calcula el total en centavos y no confía en el total recibido', async () => {
    const response = await createOrder(validBody({ total: 9999 }));

    expect(response.status).toBe(201);
    expect(response.body.data.total).toBe(28.1);

    const stored = await Order.collection.findOne({});
    expect(stored.totalCents).toBe(2810);
    expect(stored).not.toHaveProperty('total');
  });

  test('ignora status, id, createdAt y campos extra enviados por el cliente', async () => {
    const response = await createOrder(
      validBody({
        status: 'entregado',
        id: 'cliente-no-decide',
        createdAt: '2000-01-01T00:00:00.000Z',
        extra: 'ignorar',
      }),
    );

    expect(response.status).toBe(201);
    expect(response.body.data.status).toBe('recibido');
    expect(response.body.data).not.toHaveProperty('extra');
    expect(response.body.data.id).toMatch(/^[0-9a-f]{24}$/);
    expect(response.body.data.createdAt).not.toBe('2000-01-01T00:00:00.000Z');
  });

  test.each([
    ['customerName ausente', { customerName: undefined }, 'customerName'],
    ['customerName no string', { customerName: 123 }, 'customerName'],
    ['customerName vacío', { customerName: '   ' }, 'customerName'],
    ['customerName demasiado largo', { customerName: 'A'.repeat(81) }, 'customerName'],
    ['items ausente', { items: undefined }, 'items'],
    ['items no array', { items: 'hamburguesa' }, 'items'],
    ['items vacío', { items: [] }, 'items'],
  ])('rechaza %s', async (_caseName, overrides, field) => {
    const response = await createOrder(validBody(overrides));
    await expectValidationError(response, field);
  });

  test.each([
    ['nombre ausente', { name: undefined }, 'items[0].name'],
    ['nombre vacío', { name: '   ' }, 'items[0].name'],
    ['nombre demasiado largo', { name: 'A'.repeat(81) }, 'items[0].name'],
    ['cantidad string', { quantity: '2' }, 'items[0].quantity'],
    ['cantidad decimal', { quantity: 1.5 }, 'items[0].quantity'],
    ['cantidad cero', { quantity: 0 }, 'items[0].quantity'],
    ['cantidad negativa', { quantity: -2 }, 'items[0].quantity'],
    ['precio string', { unitPrice: '10.50' }, 'items[0].unitPrice'],
    ['precio negativo', { unitPrice: -1 }, 'items[0].unitPrice'],
    ['precio con más de dos decimales', { unitPrice: 1.234 }, 'items[0].unitPrice'],
  ])('rechaza un ítem con %s', async (_caseName, itemOverride, field) => {
    const response = await createOrder(
      validBody({
        items: [{ name: 'Hamburguesa', quantity: 1, unitPrice: 10, ...itemOverride }],
      }),
    );
    await expectValidationError(response, field);
  });

  test('acumula varios errores de validación en una sola respuesta', async () => {
    const response = await createOrder({
      customerName: ' ',
      items: [{ name: '', quantity: 0, unitPrice: -1 }],
    });

    expect(response.status).toBe(400);
    expect(response.body.error.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'customerName' }),
        expect.objectContaining({ field: 'items[0].name' }),
        expect.objectContaining({ field: 'items[0].quantity' }),
        expect.objectContaining({ field: 'items[0].unitPrice' }),
      ]),
    );
  });

  test('rechaza un total que no puede representarse como centavos enteros seguros', async () => {
    const response = await createOrder(
      validBody({
        items: [{ name: 'Pedido enorme', quantity: Number.MAX_SAFE_INTEGER, unitPrice: 1 }],
      })
    );

    await expectValidationError(response, 'items');
  });
});
