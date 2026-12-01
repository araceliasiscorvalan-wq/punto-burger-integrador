process.env.CORS_ORIGIN = 'http://localhost:5173';

const request = require('supertest');
const app = require('../../src/app');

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

describe('errores HTTP generales', () => {
  test('responde JSON uniforme cuando el body contiene JSON inválido', async () => {
    const response = await request(app)
      .post('/api/orders')
      .set('Content-Type', 'application/json')
      .send('{"customerName":');

    expectApiError(response, 400, 'INVALID_JSON');
  });

  test('responde JSON uniforme cuando la ruta no existe', async () => {
    const response = await request(app).get('/api/ruta-inexistente');

    expectApiError(response, 404, 'ROUTE_NOT_FOUND');
  });
});

describe('CORS', () => {
  test('permite el origen configurado', async () => {
    const response = await request(app)
      .options('/api/orders')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'GET');

    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:5173');
  });

  test('rechaza un origen diferente al configurado', async () => {
    const response = await request(app)
      .options('/api/orders')
      .set('Origin', 'https://sitio-no-permitido.example')
      .set('Access-Control-Request-Method', 'GET');

    expectApiError(response, 403, 'CORS_ORIGIN_NOT_ALLOWED');
    expect(response.headers).not.toHaveProperty('access-control-allow-origin');
  });
});
