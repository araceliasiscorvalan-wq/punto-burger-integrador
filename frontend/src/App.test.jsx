import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, data: [] }),
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('integra la cabecera, navegación y las tres funciones principales', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /punto burger/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /nuevo pedido/i })).toHaveAttribute('href', '#nuevo');
    expect(screen.getByRole('link', { name: /pendientes/i })).toHaveAttribute('href', '#pendientes');
    expect(screen.getByRole('link', { name: /historial/i })).toHaveAttribute('href', '#historial');
    expect(screen.getByRole('heading', { name: /nuevo pedido/i })).toBeInTheDocument();

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(screen.getByRole('heading', { name: /pedidos pendientes/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /todos los pedidos/i })).toBeInTheDocument();
  });
});
