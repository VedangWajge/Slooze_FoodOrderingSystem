const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  getRestaurant,
  getRestaurantMenu,
} = require('../controllers/restaurantController');
const { protect, restrictByCountry } = require('../middleware/auth');

// All routes require authentication
// All roles can view restaurants and menu items
router.get('/', protect, restrictByCountry, getRestaurants);
router.get('/:id', protect, getRestaurant);
router.get('/:id/menu', protect, getRestaurantMenu);

module.exports = router;
