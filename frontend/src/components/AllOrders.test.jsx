import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import AllOrders from './AllOrders';

const orders = [
  {
    id: 'pedido-2',
    customerName: 'Pedido reciente',
    items: [{ name: 'Gaseosa', quantity: 1, unitPrice: 3.5 }],
    total: 3.5,
    status: 'listo',
    createdAt: '2026-12-01T19:00:00.000Z',
  },
  {
    id: 'pedido-1',
    customerName: 'Pedido entregado',
    items: [{ name: 'Hamburguesa', quantity: 2, unitPrice: 12.5 }],
    total: 25,
    status: 'entregado',
    createdAt: '2026-12-01T18:00:00.000Z',
  },
];

function response(data) {
  return { ok: true, json: async () => ({ success: true, data }) };
}

describe('AllOrders', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('muestra carga mientras consulta el historial', () => {
    fetch.mockImplementation(() => new Promise(() => {}));

    render(<AllOrders />);

    expect(screen.getByText(/cargando historial de pedidos/i)).toBeInTheDocument();
  });

  test('muestra un estado vacío cuando todavía no hay pedidos', async () => {
    fetch.mockResolvedValue(response([]));

    render(<AllOrders />);

    expect(await screen.findByText(/todavía no hay pedidos registrados/i)).toBeInTheDocument();
  });

  test('muestra todos los pedidos en el orden recibido y sin botones de avance', async () => {
    fetch.mockResolvedValue(response(orders));

    render(<AllOrders />);

    const headings = await screen.findAllByRole('heading', { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      'Pedido reciente',
      'Pedido entregado',
    ]);
    expect(screen.getByText('Listo')).toBeInTheDocument();
    expect(screen.getByText('Entregado')).toBeInTheDocument();
    expect(screen.getByText('$25,00')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /avanzar/i })).not.toBeInTheDocument();
  });

  test('muestra el error de la consulta', async () => {
    fetch.mockRejectedValue(new Error('No se pudo cargar el historial.'));

    render(<AllOrders />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el historial.');
  });
});
