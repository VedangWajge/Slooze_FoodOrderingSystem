const User = require('../models/User');

// @desc    Get all payment methods for user
// @route   GET /api/payments
// @access  Private
exports.getPaymentMethods = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.status(200).json({
      success: true,
      count: user.paymentMethods.length,
      data: user.paymentMethods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Add payment method
// @route   POST /api/payments
// @access  Private (Admin only)
exports.addPaymentMethod = async (req, res) => {
  try {
    const { cardNumber, cardHolderName, expiryDate, cvv, isDefault } = req.body;

    const user = await User.findById(req.user._id);

    // If this is set as default, unset all other defaults
    if (isDefault) {
      user.paymentMethods.forEach(pm => {
        pm.isDefault = false;
      });
    }

    user.paymentMethods.push({
      cardNumber,
      cardHolderName,
      expiryDate,
      cvv,
      isDefault,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Payment method added successfully',
      data: user.paymentMethods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update payment method
// @route   PUT /api/payments/:id
// @access  Private (Admin only)
exports.updatePaymentMethod = async (req, res) => {
  try {
    const { cardNumber, cardHolderName, expiryDate, cvv, isDefault } = req.body;

    const user = await User.findById(req.user._id);

    const paymentMethod = user.paymentMethods.id(req.params.id);

    if (!paymentMethod) {
      return res.status(404).json({
        success: false,
        message: 'Payment method not found',
      });
    }

    // If this is set as default, unset all other defaults
    if (isDefault) {
      user.paymentMethods.forEach(pm => {
        pm.isDefault = false;
      });
    }

    // Update fields
    if (cardNumber) paymentMethod.cardNumber = cardNumber;
    if (cardHolderName) paymentMethod.cardHolderName = cardHolderName;
    if (expiryDate) paymentMethod.expiryDate = expiryDate;
    if (cvv) paymentMethod.cvv = cvv;
    if (isDefault !== undefined) paymentMethod.isDefault = isDefault;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Payment method updated successfully',
      data: user.paymentMethods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete payment method
// @route   DELETE /api/payments/:id
// @access  Private (Admin only)
exports.deletePaymentMethod = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const paymentMethod = user.paymentMethods.id(req.params.id);

    if (!paymentMethod) {
      return res.status(404).json({
        success: false,
        message: 'Payment method not found',
      });
    }

    paymentMethod.remove();
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Payment method deleted successfully',
      data: user.paymentMethods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
