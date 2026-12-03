import { useState } from 'react';
import { createOrder } from '../services/ordersApi';
import baconBurger from '../assets/burger-bacon.png';
import classicBurger from '../assets/burger-clasica.png';
import doubleBurger from '../assets/burger-doble.png';
import veggieBurger from '../assets/burger-veggie.png';

const emptyItem = () => ({ name: '', quantity: 1, unitPrice: '' });

const burgerMenu = [
  {
    name: 'Clásica Punto',
    description: 'Medallón, cheddar, lechuga, tomate y salsa de la casa.',
    price: 8500,
    badge: 'La de siempre',
    image: classicBurger,
  },
  {
    name: 'Doble Punto',
    description: 'Doble medallón, doble cheddar, cebolla y salsa especial.',
    price: 10500,
    badge: 'Más pedida',
    image: doubleBurger,
  },
  {
    name: 'Bacon BBQ',
    description: 'Medallón, cheddar, panceta crocante, cebolla y barbacoa.',
    price: 11500,
    badge: 'Bien potente',
    image: baconBurger,
  },
  {
    name: 'Veggie Punto',
    description: 'Medallón vegetal, queso, rúcula, tomate y alioli.',
    price: 9000,
    badge: 'Sin carne',
    image: veggieBurger,
  },
];

const formatPrice = (price) => new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
}).format(price);

export default function OrderForm({ onCreated = () => {} }) {
  const [customerName, setCustomerName] = useState('');
  const [items, setItems] = useState([emptyItem()]);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const estimatedTotal = items.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);
    return total + (Number.isFinite(quantity) && Number.isFinite(unitPrice)
      ? quantity * unitPrice
      : 0);
  }, 0);
  const totalUnits = items.reduce((total, item) => {
    const quantity = Number(item.quantity);
    return total + (Number.isFinite(quantity) && quantity > 0 ? quantity : 0);
  }, 0);

  function updateItem(index, field, value) {
    setItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  }

  function removeItem(index) {
    setItems((currentItems) => currentItems.filter((_, itemIndex) => itemIndex !== index));
  }

  function addMenuItem(menuItem) {
    setItems((currentItems) => {
      const existingIndex = currentItems.findIndex((item) => item.name === menuItem.name);

      if (existingIndex >= 0) {
        return currentItems.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: Number(item.quantity) + 1 }
            : item
        );
      }

      const firstEmptyIndex = currentItems.findIndex(
        (item) => item.name === '' && item.unitPrice === ''
      );
      const selectedItem = { name: menuItem.name, quantity: 1, unitPrice: menuItem.price };

      if (firstEmptyIndex >= 0) {
        return currentItems.map((item, index) =>
          index === firstEmptyIndex ? selectedItem : item
        );
      }

      return [...currentItems, selectedItem];
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      await createOrder({
        customerName,
        items: items.map((item) => ({
          name: item.name,
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
        })),
      });
      setCustomerName('');
      setItems([emptyItem()]);
      setStatus('success');
      setMessage('Pedido creado correctamente.');
      onCreated();
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  }

  return (
    <section className="order-form" aria-labelledby="new-order-title">
      <h2 id="new-order-title">Nuevo pedido</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="customer-name">Nombre del cliente</label>
        <input
          id="customer-name"
          name="customerName"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          maxLength="80"
          required
        />

        <fieldset className="menu-fieldset">
          <legend>Elegí del menú</legend>
          <p className="menu-help">Deslizá para ver todas las opciones y sumá la que quieras al pedido.</p>
          <div className="burger-menu" aria-label="Carrusel de hamburguesas">
            {burgerMenu.map((burger) => (
              <article className="menu-card" key={burger.name}>
                <img className="menu-photo" src={burger.image} alt="" aria-hidden="true" />
                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <span className="menu-badge">{burger.badge}</span>
                  </div>
                  <h3>{burger.name}</h3>
                  <p>{burger.description}</p>
                  <div className="menu-card-footer">
                    <strong>{formatPrice(burger.price)}</strong>
                    <button
                      className="button menu-add-button"
                      type="button"
                      onClick={() => addMenuItem(burger)}
                      aria-label={`Sumar ${burger.name} al pedido`}
                    >
                      + Sumar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Detalle del pedido</legend>
          <div className="items-stack">{items.map((item, index) => {
            const number = index + 1;
            return (
              <div className="item-row" key={number}>
                <label htmlFor={`item-name-${number}`}>Producto {number}</label>
                <input
                  id={`item-name-${number}`}
                  value={item.name}
                  onChange={(event) => updateItem(index, 'name', event.target.value)}
                  maxLength="80"
                  required
                />

                <label htmlFor={`item-quantity-${number}`}>Cantidad {number}</label>
                <input
                  id={`item-quantity-${number}`}
                  type="number"
                  min="1"
                  step="1"
                  value={item.quantity}
                  onChange={(event) => updateItem(index, 'quantity', event.target.value)}
                  required
                />

                <label htmlFor={`item-price-${number}`}>Precio unitario {number}</label>
                <input
                  id={`item-price-${number}`}
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(event) => updateItem(index, 'unitPrice', event.target.value)}
                  required
                />

                {items.length > 1 && (
                  <button className="button button-ghost button-remove" type="button" onClick={() => removeItem(index)}>
                    Quitar producto {number}
                  </button>
                )}
              </div>
            );
          })}</div>
        </fieldset>

        <aside className="order-summary" aria-live="polite" aria-label="Resumen del pedido">
          <div>
            <span>Productos seleccionados</span>
            <strong>{totalUnits}</strong>
          </div>
          <div className="order-total">
            <span>Total estimado</span>
            <strong>{formatPrice(estimatedTotal)}</strong>
          </div>
          <p>El total definitivo se valida y calcula en el servidor.</p>
        </aside>

        <div className="form-actions">
          <button className="button button-secondary" type="button" onClick={() => setItems((current) => [...current, emptyItem()])}>
            Agregar producto
          </button>
          <button className="button button-primary" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Creando pedido...' : 'Crear pedido'}
          </button>
        </div>
      </form>

      {status === 'success' && <p className="notice notice-success" role="status">{message}</p>}
      {status === 'error' && <p className="notice notice-error" role="alert">{message}</p>}
    </section>
  );
}
