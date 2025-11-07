const express = require('express');
const router = express.Router();
const {
  createOrder,
  checkoutOrder,
  getOrders,
  getOrder,
  cancelOrder,
} = require('../controllers/orderController');
const { protect, authorize, restrictByCountry } = require('../middleware/auth');

// All routes require authentication
router.get('/', protect, restrictByCountry, getOrders);
router.get('/:id', protect, getOrder);

// All roles can create order (add items to cart)
router.post('/', protect, createOrder);

// Only admin and manager can place order (checkout & pay)
router.put('/:id/checkout', protect, authorize('admin', 'manager'), checkoutOrder);

// Only admin and manager can cancel order
router.put('/:id/cancel', protect, authorize('admin', 'manager'), cancelOrder);

module.exports = router;
