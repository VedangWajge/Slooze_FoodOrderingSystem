const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

// @desc    Create new order (add items to cart)
// @route   POST /api/orders
// @access  Private (All roles)
exports.createOrder = async (req, res) => {
  try {
    const { restaurantId, items, deliveryAddress } = req.body;

    // Verify restaurant exists and user has access
    const restaurant = await Restaurant.findById(restaurantId);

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
        message: 'Not authorized to order from this restaurant',
      });
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);

      if (!menuItem) {
        return res.status(404).json({
          success: false,
          message: `Menu item ${item.menuItemId} not found`,
        });
      }

      orderItems.push({
        menuItemId: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: item.quantity,
      });

      totalAmount += menuItem.price * item.quantity;
    }

    // Create order (pending status - not yet paid)
    const order = await Order.create({
      userId: req.user._id,
      restaurantId,
      items: orderItems,
      totalAmount,
      status: 'pending',
      country: restaurant.country,
      deliveryAddress,
    });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Checkout order (place order and pay)
// @route   PUT /api/orders/:id/checkout
// @access  Private (Admin, Manager only)
exports.checkoutOrder = async (req, res) => {
  try {
    const { paymentMethodId } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns the order
    if (order.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to checkout this order',
      });
    }

    // Check country access for non-admin users (Bonus Feature)
    if (req.user.role !== 'admin' && order.country !== req.user.country) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    // Get payment method
    const paymentMethod = req.user.paymentMethods.find(
      pm => pm._id.toString() === paymentMethodId
    );

    if (!paymentMethod) {
      return res.status(404).json({
        success: false,
        message: 'Payment method not found',
      });
    }

    // Update order with payment info and confirm
    order.paymentMethod = {
      cardNumber: `****${paymentMethod.cardNumber.slice(-4)}`,
      cardHolderName: paymentMethod.cardHolderName,
    };
    order.status = 'confirmed';

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order placed successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all orders for user
// @route   GET /api/orders
// @access  Private
exports.getOrders = async (req, res) => {
  try {
    let query = { userId: req.user._id };

    // Apply country filter for non-admin users (Bonus Feature)
    if (req.countryFilter) {
      query = { ...query, ...req.countryFilter };
    }

    const orders = await Order.find(query)
      .populate('restaurantId', 'name cuisine')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('restaurantId', 'name cuisine');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns the order
    if (order.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    // Check country access for non-admin users (Bonus Feature)
    if (req.user.role !== 'admin' && order.country !== req.user.country) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private (Admin, Manager only)
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns the order
    if (order.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order',
      });
    }

    // Check country access for non-admin users (Bonus Feature)
    if (req.user.role !== 'admin' && order.country !== req.user.country) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    // Check if order can be cancelled
    if (order.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Order is already cancelled',
      });
    }

    if (order.status === 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel delivered order',
      });
    }

    order.status = 'cancelled';
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
