import { useState } from 'react';
import { createOrder } from '../services/ordersApi';

const emptyItem = () => ({ name: '', quantity: 1, unitPrice: '' });

export default function OrderForm({ onCreated = () => {} }) {
  const [customerName, setCustomerName] = useState('');
  const [items, setItems] = useState([emptyItem()]);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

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

        <fieldset>
          <legend>Productos</legend>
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
