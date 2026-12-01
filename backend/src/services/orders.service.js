const Order = require('../models/order.model');
const { ORDER_STATUS } = require('../constants/orderStatus');
const { toCents, fromCents } = require('../utils/money');
const AppError = require('../errors/AppError');

const NEXT_STATUS = Object.freeze({
  [ORDER_STATUS.RECEIVED]: ORDER_STATUS.PREPARING,
  [ORDER_STATUS.PREPARING]: ORDER_STATUS.READY,
  [ORDER_STATUS.READY]: ORDER_STATUS.DELIVERED,
});

function serializeOrder(order) {
  return {
    id: order._id.toString(),
    customerName: order.customerName,
    items: order.items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      unitPrice: fromCents(item.unitPriceCents),
    })),
    total: fromCents(order.totalCents),
    status: order.status,
    createdAt: order.createdAt.toISOString(),
  };
}

async function createOrder(input) {
  const items = input.items.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unitPriceCents: toCents(item.unitPrice),
  }));
  const totalCents = items.reduce(
    (total, item) => total + item.quantity * item.unitPriceCents,
    0
  );

  const order = await Order.create({
    customerName: input.customerName,
    items,
    totalCents,
    status: ORDER_STATUS.RECEIVED,
  });

  return serializeOrder(order);
}

async function getPendingOrders() {
  const orders = await Order.find({ status: { $ne: ORDER_STATUS.DELIVERED } }).sort({ createdAt: 1 });
  return orders.map(serializeOrder);
}

async function getAllOrders() {
  const orders = await Order.find({}).sort({ createdAt: -1 });
  return orders.map(serializeOrder);
}

async function advanceOrder(id, currentStatus) {
  const exists = await Order.exists({ _id: id });
  if (!exists) {
    throw new AppError('No se encontró el pedido solicitado.', 404, 'ORDER_NOT_FOUND');
  }

  const nextStatus = NEXT_STATUS[currentStatus];
  if (!nextStatus) {
    throw new AppError(
      'El pedido ya no puede avanzar a otro estado.',
      409,
      'INVALID_STATE_TRANSITION'
    );
  }

  const updatedOrder = await Order.findOneAndUpdate(
    { _id: id, status: currentStatus },
    { $set: { status: nextStatus } },
    { returnDocument: 'after', runValidators: true }
  );

  if (!updatedOrder) {
    throw new AppError(
      'El estado del pedido cambió. Actualizá el listado antes de volver a intentar.',
      409,
      'INVALID_STATE_TRANSITION'
    );
  }

  return serializeOrder(updatedOrder);
}

module.exports = { createOrder, getPendingOrders, getAllOrders, advanceOrder };
