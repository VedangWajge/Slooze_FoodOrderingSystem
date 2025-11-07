const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Private (All roles)
exports.getRestaurants = async (req, res) => {
  try {
    let query = {};

    // Apply country filter for non-admin users (Bonus Feature)
    if (req.countryFilter) {
      query = { ...query, ...req.countryFilter };
    }

    const restaurants = await Restaurant.find(query);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Private (All roles)
exports.getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    // Check country access for non-admin users (Bonus Feature)
    if (req.user.role !== 'admin' && restaurant.country !== req.user.country) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this restaurant',
      });
    }

    res.status(200).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get menu items for a restaurant
// @route   GET /api/restaurants/:id/menu
// @access  Private (All roles)
exports.getRestaurantMenu = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    // Check country access for non-admin users (Bonus Feature)
    if (req.user.role !== 'admin' && restaurant.country !== req.user.country) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this restaurant menu',
      });
    }

    const menuItems = await MenuItem.find({ restaurantId: req.params.id });

    res.status(200).json({
      success: true,
      count: menuItems.length,
      data: menuItems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
