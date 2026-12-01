const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    throw new Error('No se pudo conectar con la API.');
  }
}

export async function createOrder(order) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  const result = await readJson(response);

  if (!response.ok) {
    throw new Error(result.error?.message || 'No se pudo crear el pedido.');
  }

  return result.data;
}

export async function getPendingOrders() {
  const response = await fetch(`${API_URL}/api/orders/pending`);
  const result = await readJson(response);

  if (!response.ok) {
    throw new Error(result.error?.message || 'No se pudieron consultar los pedidos pendientes.');
  }

  return result.data;
}

export async function getAllOrders() {
  const response = await fetch(`${API_URL}/api/orders`);
  const result = await readJson(response);

  if (!response.ok) {
    throw new Error(result.error?.message || 'No se pudo consultar el historial de pedidos.');
  }

  return result.data;
}

export async function advanceOrder(id, currentStatus) {
  const response = await fetch(`${API_URL}/api/orders/${id}/advance`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ currentStatus }),
  });
  const result = await readJson(response);

  if (!response.ok) {
    throw new Error(result.error?.message || 'No se pudo avanzar el pedido.');
  }

  return result.data;
}
