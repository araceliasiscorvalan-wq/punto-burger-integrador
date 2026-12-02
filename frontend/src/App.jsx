import { useState } from 'react';
import AllOrders from './components/AllOrders';
import OrderForm from './components/OrderForm';
import PendingOrders from './components/PendingOrders';
import deliveryScooter from './assets/delivery-scooter-green.png';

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
            <svg viewBox="0 0 64 64" role="presentation">
              <path className="logo-bun" d="M10 29c1-12 9-19 22-19s21 7 22 19H10Z" />
              <path className="logo-filling" d="M9 34h46l-8 7-9-4-8 5-8-5-8 4-5-7Z" />
              <path className="logo-bun" d="M10 46h44c0 6-5 9-11 9H21c-6 0-11-3-11-9Z" />
              <circle cx="25" cy="19" r="1.7" />
              <circle cx="36" cy="16" r="1.7" />
              <circle cx="44" cy="22" r="1.7" />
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
            <h1 id="page-title" aria-label="Punto Burger">
              Punt
              <span className="burger-letter" aria-hidden="true">
                <svg viewBox="0 0 64 64" role="presentation">
                  <path className="burger-bun" d="M10 29c1-12 9-19 22-19s21 7 22 19H10Z" />
                  <path className="burger-filling" d="M9 34h46l-8 7-9-4-8 5-8-5-8 4-5-7Z" />
                  <path className="burger-bun" d="M10 46h44c0 6-5 9-11 9H21c-6 0-11-3-11-9Z" />
                  <circle cx="25" cy="19" r="1.7" />
                  <circle cx="36" cy="16" r="1.7" />
                  <circle cx="44" cy="22" r="1.7" />
                </svg>
              </span>
              <span> Burger</span>
            </h1>
            <p className="hero-copy">
              Hechas al momento, disfrutadas a lo grande.
            </p>
          </div>
          <div className="order-flow">
            <img className="delivery-scooter" src={deliveryScooter} alt="" aria-hidden="true" />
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
