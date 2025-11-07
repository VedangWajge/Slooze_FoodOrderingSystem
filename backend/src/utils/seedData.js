const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

// Load env vars
dotenv.config();

// Connect to database
mongoose.connect(process.env.MONGODB_URI);

// Users data as per assignment
const users = [
  {
    name: 'Nick Fury',
    email: 'nick.fury@shield.com',
    password: 'password123',
    role: 'admin',
    country: 'America',
    paymentMethods: [
      {
        cardNumber: '4532123456789012',
        cardHolderName: 'Nick Fury',
        expiryDate: '12/25',
        cvv: '123',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Captain Marvel',
    email: 'captain.marvel@shield.com',
    password: 'password123',
    role: 'manager',
    country: 'India',
    paymentMethods: [
      {
        cardNumber: '5412345678901234',
        cardHolderName: 'Captain Marvel',
        expiryDate: '11/25',
        cvv: '456',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Captain America',
    email: 'captain.america@shield.com',
    password: 'password123',
    role: 'manager',
    country: 'America',
    paymentMethods: [
      {
        cardNumber: '4916123456789012',
        cardHolderName: 'Captain America',
        expiryDate: '10/25',
        cvv: '789',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Thanos',
    email: 'thanos@shield.com',
    password: 'password123',
    role: 'member',
    country: 'India',
  },
  {
    name: 'Thor',
    email: 'thor@shield.com',
    password: 'password123',
    role: 'member',
    country: 'India',
  },
  {
    name: 'Travis',
    email: 'travis@shield.com',
    password: 'password123',
    role: 'member',
    country: 'America',
  },
];

// Restaurant data
const restaurants = [
  // India Restaurants
  {
    name: 'Spice Paradise',
    description: 'Authentic Indian cuisine with traditional flavors',
    cuisine: 'Indian',
    country: 'India',
    rating: 4.5,
    address: 'MG Road, Mumbai, India',
    image: 'https://via.placeholder.com/400x300',
  },
  {
    name: 'Curry House',
    description: 'Best curries and tandoori dishes in town',
    cuisine: 'Indian',
    country: 'India',
    rating: 4.3,
    address: 'Connaught Place, New Delhi, India',
    image: 'https://via.placeholder.com/400x300',
  },
  {
    name: 'Dosa Corner',
    description: 'South Indian breakfast and snacks specialist',
    cuisine: 'South Indian',
    country: 'India',
    rating: 4.7,
    address: 'Brigade Road, Bangalore, India',
    image: 'https://via.placeholder.com/400x300',
  },
  // America Restaurants
  {
    name: 'Burger Heaven',
    description: 'Premium burgers and fries',
    cuisine: 'American',
    country: 'America',
    rating: 4.6,
    address: '5th Avenue, New York, USA',
    image: 'https://via.placeholder.com/400x300',
  },
  {
    name: 'Pizza Palace',
    description: 'Wood-fired pizzas with fresh ingredients',
    cuisine: 'Italian',
    country: 'America',
    rating: 4.4,
    address: 'Hollywood Blvd, Los Angeles, USA',
    image: 'https://via.placeholder.com/400x300',
  },
  {
    name: 'Taco Fiesta',
    description: 'Authentic Mexican tacos and burritos',
    cuisine: 'Mexican',
    country: 'America',
    rating: 4.5,
    address: 'Main Street, Austin, USA',
    image: 'https://via.placeholder.com/400x300',
  },
];

// Seed function
const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Restaurant.deleteMany();
    await MenuItem.deleteMany();

    console.log('Data cleared...');

    // Create users
    const createdUsers = await User.create(users);
    console.log(`${createdUsers.length} users created...`);

    // Create restaurants
    const createdRestaurants = await Restaurant.create(restaurants);
    console.log(`${createdRestaurants.length} restaurants created...`);

    // Create menu items for each restaurant
    const menuItems = [];

    for (const restaurant of createdRestaurants) {
      if (restaurant.country === 'India') {
        menuItems.push(
          {
            restaurantId: restaurant._id,
            name: 'Chicken Tikka Masala',
            description: 'Tender chicken in creamy tomato sauce',
            price: 350,
            category: 'Main Course',
            isVegetarian: false,
          },
          {
            restaurantId: restaurant._id,
            name: 'Paneer Butter Masala',
            description: 'Cottage cheese in rich butter gravy',
            price: 280,
            category: 'Main Course',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'Garlic Naan',
            description: 'Soft bread topped with garlic',
            price: 60,
            category: 'Appetizer',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'Gulab Jamun',
            description: 'Sweet milk dumplings in sugar syrup',
            price: 80,
            category: 'Dessert',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'Mango Lassi',
            description: 'Refreshing yogurt drink with mango',
            price: 70,
            category: 'Beverage',
            isVegetarian: true,
          }
        );
      } else {
        menuItems.push(
          {
            restaurantId: restaurant._id,
            name: 'Classic Cheeseburger',
            description: 'Beef patty with cheese, lettuce, and tomato',
            price: 12.99,
            category: 'Main Course',
            isVegetarian: false,
          },
          {
            restaurantId: restaurant._id,
            name: 'Caesar Salad',
            description: 'Fresh romaine with Caesar dressing',
            price: 8.99,
            category: 'Appetizer',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'French Fries',
            description: 'Crispy golden fries with sea salt',
            price: 4.99,
            category: 'Snack',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'Chocolate Brownie',
            description: 'Warm chocolate brownie with ice cream',
            price: 6.99,
            category: 'Dessert',
            isVegetarian: true,
          },
          {
            restaurantId: restaurant._id,
            name: 'Coca Cola',
            description: 'Chilled soft drink',
            price: 2.99,
            category: 'Beverage',
            isVegetarian: true,
          }
        );
      }
    }

    const createdMenuItems = await MenuItem.create(menuItems);
    console.log(`${createdMenuItems.length} menu items created...`);

    console.log('Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('==================');
    console.log('Admin: nick.fury@shield.com / password123');
    console.log('Manager (India): captain.marvel@shield.com / password123');
    console.log('Manager (America): captain.america@shield.com / password123');
    console.log('Member (India): thanos@shield.com / password123');
    console.log('Member (India): thor@shield.com / password123');
    console.log('Member (America): travis@shield.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
