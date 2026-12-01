const ordersService = require('../services/orders.service');
const { sendSuccess } = require('../utils/response');

async function createOrder(req, res, next) {
  try {
    const order = await ordersService.createOrder(req.validatedOrder);
    return sendSuccess(res, 201, order);
  } catch (error) {
    return next(error);
  }
}

async function getPendingOrders(_req, res, next) {
  try {
    const orders = await ordersService.getPendingOrders();
    return sendSuccess(res, 200, orders);
  } catch (error) {
    return next(error);
  }
}

async function getAllOrders(_req, res, next) {
  try {
    const orders = await ordersService.getAllOrders();
    return sendSuccess(res, 200, orders);
  } catch (error) {
    return next(error);
  }
}

async function advanceOrder(req, res, next) {
  try {
    const order = await ordersService.advanceOrder(req.params.id, req.body.currentStatus);
    return sendSuccess(res, 200, order);
  } catch (error) {
    return next(error);
  }
}

module.exports = { createOrder, getPendingOrders, getAllOrders, advanceOrder };
