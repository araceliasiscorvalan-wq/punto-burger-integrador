import { useEffect, useState } from 'react';
import { getAllOrders } from '../services/ordersApi';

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

export default function AllOrders({ refreshKey = 0 }) {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getAllOrders()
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

  if (status === 'loading') {
    return <p className="empty-state" role="status">Cargando historial de pedidos...</p>;
  }

  if (status === 'error') {
    return <p className="notice notice-error" role="alert">{error}</p>;
  }

  return (
    <section className="orders-section" aria-labelledby="all-orders-title">
      <h2 id="all-orders-title">Todos los pedidos</h2>

      {orders.length === 0 ? (
        <p className="empty-state">Todavía no hay pedidos registrados.</p>
      ) : (
        <div className="history-grid">
          {orders.map((order) => (
            <article className="order-card history-card" key={order.id}>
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
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
