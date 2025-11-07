const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide restaurant name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide restaurant description'],
  },
  cuisine: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    enum: ['India', 'America'],
    required: [true, 'Please provide country'],
  },
  rating: {
    type: Number,
    default: 4.0,
    min: 0,
    max: 5,
  },
  address: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
