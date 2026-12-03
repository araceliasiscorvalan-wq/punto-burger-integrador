import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import OrderForm from './OrderForm';

describe('OrderForm', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('muestra los campos iniciales y permite agregar otro producto', async () => {
    const user = userEvent.setup();
    render(<OrderForm />);

    expect(screen.getByRole('heading', { name: /nuevo pedido/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/nombre del cliente/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/producto 1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cantidad 1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/precio unitario 1/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /agregar producto/i }));

    expect(screen.getByLabelText(/producto 2/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /quitar producto 2/i })).toBeInTheDocument();
  });

  test('permite elegir hamburguesas del menú y repetir una opción', async () => {
    const user = userEvent.setup();
    render(<OrderForm />);

    expect(screen.getByRole('heading', { name: /doble punto/i })).toBeInTheDocument();
    expect(screen.getByText('$ 10.500')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /sumar doble punto al pedido/i }));

    expect(screen.getByLabelText(/producto 1/i)).toHaveValue('Doble Punto');
    expect(screen.getByLabelText(/precio unitario 1/i)).toHaveValue(10500);

    await user.click(screen.getByRole('button', { name: /sumar doble punto al pedido/i }));

    expect(screen.getByLabelText(/cantidad 1/i)).toHaveValue(2);
  });

  test('muestra la suma estimada de cantidades y precios seleccionados', async () => {
    const user = userEvent.setup();
    render(<OrderForm />);

    await user.click(screen.getByRole('button', { name: /sumar clásica punto al pedido/i }));
    await user.click(screen.getByRole('button', { name: /sumar clásica punto al pedido/i }));
    await user.click(screen.getByRole('button', { name: /sumar doble punto al pedido/i }));

    const summary = screen.getByLabelText(/resumen del pedido/i);
    expect(summary).toHaveTextContent(/productos seleccionados\s*3/i);
    expect(summary).toHaveTextContent(/total estimado\s*\$\s*27\.500/i);
  });

  test('envía solamente los datos del pedido y muestra confirmación', async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: { id: 'pedido-1' } }),
    });
    render(<OrderForm />);

    await user.type(screen.getByLabelText(/nombre del cliente/i), 'Ana Pérez');
    await user.type(screen.getByLabelText(/producto 1/i), 'Hamburguesa');
    await user.clear(screen.getByLabelText(/cantidad 1/i));
    await user.type(screen.getByLabelText(/cantidad 1/i), '2');
    await user.type(screen.getByLabelText(/precio unitario 1/i), '12.50');
    await user.click(screen.getByRole('button', { name: /crear pedido/i }));

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    expect(fetch).toHaveBeenCalledWith('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: 'Ana Pérez',
        items: [{ name: 'Hamburguesa', quantity: 2, unitPrice: 12.5 }],
      }),
    });
    expect(await screen.findByText(/pedido creado correctamente/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nombre del cliente/i)).toHaveValue('');
  });

  test('deshabilita el envío mientras espera la respuesta', async () => {
    const user = userEvent.setup();
    fetch.mockImplementation(() => new Promise(() => {}));
    render(<OrderForm />);

    await user.type(screen.getByLabelText(/nombre del cliente/i), 'Ana');
    await user.type(screen.getByLabelText(/producto 1/i), 'Papas');
    await user.type(screen.getByLabelText(/precio unitario 1/i), '5');
    await user.click(screen.getByRole('button', { name: /crear pedido/i }));

    expect(screen.getByRole('button', { name: /creando pedido/i })).toBeDisabled();
  });

  test('muestra el mensaje del backend cuando la creación falla', async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({
        success: false,
        error: { message: 'Los datos enviados no son válidos.' },
      }),
    });
    render(<OrderForm />);

    await user.type(screen.getByLabelText(/nombre del cliente/i), 'Ana');
    await user.type(screen.getByLabelText(/producto 1/i), 'Papas');
    await user.type(screen.getByLabelText(/precio unitario 1/i), '5');
    await user.click(screen.getByRole('button', { name: /crear pedido/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Los datos enviados no son válidos.');
  });
});
