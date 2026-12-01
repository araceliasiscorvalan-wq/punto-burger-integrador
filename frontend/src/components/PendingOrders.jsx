import { useEffect, useState } from 'react';
import { advanceOrder, getPendingOrders } from '../services/ordersApi';

const NEXT_STATUS = {
  recibido: 'en preparación',
  'en preparación': 'listo',
  listo: 'entregado',
};

const STATUS_LABEL = {
  recibido: 'Recibido',
  'en preparación': 'En preparación',
  listo: 'Listo',
  entregado: 'Entregado',
};

function formatMoney(value) {
  return `$${value.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function PendingOrders({ refreshKey = 0, onOrderAdvanced = () => {} }) {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [advancingId, setAdvancingId] = useState(null);

  useEffect(() => {
    let active = true;

    getPendingOrders()
      .then((data) => {
        if (!active) return;
        setOrders(data);
        setStatus('success');
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message);
        setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  async function handleAdvance(order) {
    setAdvancingId(order.id);
    setError('');

    try {
      const updatedOrder = await advanceOrder(order.id, order.status);
      setOrders((currentOrders) =>
        updatedOrder.status === 'entregado'
          ? currentOrders.filter((currentOrder) => currentOrder.id !== updatedOrder.id)
          : currentOrders.map((currentOrder) =>
              currentOrder.id === updatedOrder.id ? updatedOrder : currentOrder
            )
      );
      onOrderAdvanced(updatedOrder);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setAdvancingId(null);
    }
  }

  if (status === 'loading') {
    return <p className="empty-state" role="status">Cargando pedidos pendientes...</p>;
  }

  if (status === 'error') {
    return <p className="notice notice-error" role="alert">{error}</p>;
  }

  return (
    <section className="orders-section" aria-labelledby="pending-orders-title">
      <h2 id="pending-orders-title">Pedidos pendientes</h2>

      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {orders.length === 0 ? (
        <p className="empty-state">No hay pedidos pendientes.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <header>
                <h3>{order.customerName}</h3>
                <span className="status-badge" data-status={order.status}>{STATUS_LABEL[order.status]}</span>
              </header>

              <ul>
                {order.items.map((item, index) => (
                  <li key={`${order.id}-${item.name}-${index}`}>
                    {item.quantity} × {item.name}
                  </li>
                ))}
              </ul>

              <div className="card-footer"><p>Total: <strong>{formatMoney(order.total)}</strong></p>
              <time dateTime={order.createdAt}>
                {new Date(order.createdAt).toLocaleString('es-AR')}
              </time></div>
              <button
                className="button button-primary button-full"
                type="button"
                disabled={advancingId === order.id}
                onClick={() => handleAdvance(order)}
              >
                {advancingId === order.id
                  ? 'Actualizando...'
                  : `Avanzar a ${NEXT_STATUS[order.status]}`}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
