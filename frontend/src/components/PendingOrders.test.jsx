import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import PendingOrders from './PendingOrders';

const pendingOrder = {
  id: 'pedido-1',
  customerName: 'Ana Pérez',
  items: [{ name: 'Hamburguesa', quantity: 2, unitPrice: 12.5 }],
  total: 25,
  status: 'recibido',
  createdAt: '2026-12-01T18:30:00.000Z',
};

function jsonResponse(data, ok = true) {
  return { ok, json: async () => data };
}

describe('PendingOrders', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('muestra el estado de carga mientras consulta los pedidos', () => {
    fetch.mockImplementation(() => new Promise(() => {}));

    render(<PendingOrders />);

    expect(screen.getByText(/cargando pedidos pendientes/i)).toBeInTheDocument();
  });

  test('muestra un estado vacío cuando no hay pedidos pendientes', async () => {
    fetch.mockResolvedValue(jsonResponse({ success: true, data: [] }));

    render(<PendingOrders />);

    expect(await screen.findByText(/no hay pedidos pendientes/i)).toBeInTheDocument();
  });

  test('muestra los datos, productos y total de cada pedido', async () => {
    fetch.mockResolvedValue(jsonResponse({ success: true, data: [pendingOrder] }));

    render(<PendingOrders />);

    expect(await screen.findByRole('heading', { name: 'Ana Pérez' })).toBeInTheDocument();
    expect(screen.getByText(/2 × hamburguesa/i)).toBeInTheDocument();
    expect(screen.getByText('$25,00')).toBeInTheDocument();
    expect(screen.getByText('Recibido')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /avanzar a en preparación/i })).toBeInTheDocument();
  });

  test('muestra un error cuando no puede consultar los pedidos', async () => {
    fetch.mockRejectedValue(new Error('No se pudo conectar con el servidor.'));

    render(<PendingOrders />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo conectar con el servidor.'
    );
  });

  test('no muestra detalles técnicos si la API responde HTML en lugar de JSON', async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => {
        throw new SyntaxError('Unexpected token <');
      },
    });

    render(<PendingOrders />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con la API.');
    expect(screen.queryByText(/unexpected token/i)).not.toBeInTheDocument();
  });

  test('avanza usando el estado actual y actualiza la tarjeta', async () => {
    const user = userEvent.setup();
    const advancedOrder = { ...pendingOrder, status: 'en preparación' };
    fetch
      .mockResolvedValueOnce(jsonResponse({ success: true, data: [pendingOrder] }))
      .mockResolvedValueOnce(jsonResponse({ success: true, data: advancedOrder }));
    render(<PendingOrders />);

    await user.click(
      await screen.findByRole('button', { name: /avanzar a en preparación/i })
    );

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(fetch).toHaveBeenLastCalledWith('/api/orders/pedido-1/advance', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentStatus: 'recibido' }),
    });
    expect(await screen.findByText('En preparación')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /avanzar a listo/i })).toBeInTheDocument();
  });
});
