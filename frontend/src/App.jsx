import { useState } from 'react';
import AllOrders from './components/AllOrders';
import OrderForm from './components/OrderForm';
import PendingOrders from './components/PendingOrders';

export default function App() {
  const [pendingVersion, setPendingVersion] = useState(0);
  const [historyVersion, setHistoryVersion] = useState(0);

  function handleOrderCreated() {
    setPendingVersion((version) => version + 1);
    setHistoryVersion((version) => version + 1);
  }

  function handleOrderAdvanced() {
    setHistoryVersion((version) => version + 1);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Punto Burger, inicio">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="presentation">
              <path d="M10 21c.7-7 6-11 14-11s13.3 4 14 11H10Z" />
              <path d="M9 25h30" />
              <path d="m11 29 5 3 6-3 6 3 5-3 5 3" />
              <path d="M10 36h28c0 3-2 5-5 5H15c-3 0-5-2-5-5Z" />
            </svg>
          </span>
          <span>Punto Burger</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#nuevo">Nuevo pedido</a>
          <a href="#pendientes">Pendientes</a>
          <a href="#historial">Historial</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Panel de cocina</p>
            <h1 id="page-title">Punto Burger</h1>
            <p className="hero-copy">
              Hamburguesas al punto, pedidos claros y cada entrega bajo control.
            </p>
          </div>
          <div className="order-flow">
            <p>Así avanza cada pedido</p>
            <div className="route-map">
              <svg className="route-path route-path-wide" viewBox="0 0 720 70" preserveAspectRatio="none" aria-hidden="true">
                <path d="M70 35 C145 2 205 68 275 35 S405 2 465 35 S585 68 650 35" />
              </svg>
              <ol className="route-line" aria-label="Flujo de estados del pedido">
                <li><span aria-hidden="true">1</span><strong>Recibido</strong></li>
                <li><span aria-hidden="true">2</span><strong>En preparación</strong></li>
                <li><span aria-hidden="true">3</span><strong>Listo</strong></li>
                <li><span aria-hidden="true">4</span><strong>Entregado</strong></li>
              </ol>
            </div>
          </div>
        </section>

        <div className="dashboard-grid">
          <div id="nuevo" className="panel panel-form">
            <OrderForm onCreated={handleOrderCreated} />
          </div>
          <div id="pendientes" className="panel panel-pending">
            <PendingOrders
              refreshKey={pendingVersion}
              onOrderAdvanced={handleOrderAdvanced}
            />
          </div>
        </div>

        <div id="historial" className="panel panel-history">
          <AllOrders refreshKey={historyVersion} />
        </div>
      </main>

      <footer>
        <p>Gestión de pedidos · Food truck</p>
      </footer>
    </div>
  );
}
