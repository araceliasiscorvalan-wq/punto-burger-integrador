const express = require('express');
const {
  createOrder,
  getPendingOrders,
  getAllOrders,
  advanceOrder,
} = require('../controllers/orders.controller');
const validateCreateOrder = require('../middlewares/validateCreateOrder');
const validateObjectId = require('../middlewares/validateObjectId');

const router = express.Router();

router.post('/', validateCreateOrder, createOrder);
router.get('/', getAllOrders);
router.get('/pending', getPendingOrders);
router.patch('/:id/advance', validateObjectId, advanceOrder);

module.exports = router;
