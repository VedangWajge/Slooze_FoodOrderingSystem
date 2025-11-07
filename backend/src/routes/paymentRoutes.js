const express = require('express');
const router = express.Router();
const {
  getPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  deletePaymentMethod,
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// Get all payment methods - All authenticated users
router.get('/', protect, getPaymentMethods);

// Only admin can modify payment methods
router.post('/', protect, authorize('admin'), addPaymentMethod);
router.put('/:id', protect, authorize('admin'), updatePaymentMethod);
router.delete('/:id', protect, authorize('admin'), deletePaymentMethod);

module.exports = router;
