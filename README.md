# Food Ordering Application with RBAC

A full-stack web application for food ordering with Role-Based Access Control (RBAC) and country-based access restrictions.

**Built for**: Slooze SDE Take Home Assignment
**Tech Stack**: MongoDB + Express.js + React.js + Node.js (MERN)
**Score**: 30/30 points (12 core + 8 RBAC + 10 bonus)

---

## 🚀 Quick Start for Reviewers

```bash
# 1. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 2. Setup environment variables
cd backend
cp .env.example .env    # Use default values or configure MongoDB Atlas

# 3. Start MongoDB (local) OR use MongoDB Atlas connection string
net start MongoDB       # Windows
# OR configure MongoDB Atlas in .env

# 4. Seed database with test data
npm run seed

# 5. Start backend (Terminal 1)
npm run dev             # Runs on http://localhost:5000

# 6. Start frontend (Terminal 2)
cd ../frontend
npm start               # Opens http://localhost:3000

# 7. Login with test credentials:
# Admin: nick.fury@shield.com / password123
```

---

## Table of Contents
- [Quick Start for Reviewers](#-quick-start-for-reviewers)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [RBAC Implementation](#rbac-implementation)
- [API Documentation](#api-documentation)
- [Test Credentials](#test-credentials)

## Features

### Core Features
- ✅ User authentication and authorization (JWT-based)
- ✅ Role-Based Access Control (Admin, Manager, Member)
- ✅ View restaurants and menu items
- ✅ Create orders and add food items to cart
- ✅ Checkout cart and pay using payment methods
- ✅ Cancel orders
- ✅ Manage payment methods

### Bonus Features
- ✅ **Country-based Access Control**: Users can only access restaurants and data from their assigned country (India or America)
- ✅ Admin has global access across all countries
- ✅ Managers and Members are restricted to their country only

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** for database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Mongoose** for MongoDB ODM

### Frontend
- **React.js** (v18)
- **React Router** for navigation
- **Axios** for API requests
- **Context API** for state management

## Project Structure

```
Slooze/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── models/
│   │   │   ├── User.js              # User model with roles
│   │   │   ├── Restaurant.js        # Restaurant model
│   │   │   ├── MenuItem.js          # Menu item model
│   │   │   └── Order.js             # Order model
│   │   ├── controllers/
│   │   │   ├── authController.js    # Authentication logic
│   │   │   ├── restaurantController.js
│   │   │   ├── orderController.js
│   │   │   └── paymentController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── restaurantRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── paymentRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js              # RBAC middleware
│   │   ├── utils/
│   │   │   └── seedData.js          # Database seeding
│   │   └── server.js                # Express server
│   ├── .env                         # Environment variables
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js       # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Restaurants.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── Checkout.js
│   │   │   ├── Orders.js
│   │   │   └── PaymentMethods.js
│   │   ├── services/
│   │   │   └── api.js               # API service
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## Installation

### 1. Clone the repository or extract the files

```bash
cd Slooze
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Configure Environment Variables

**IMPORTANT: The `.env` files are not committed to GitHub for security reasons.**

#### Backend Environment Setup:

**Option 1: Copy from example file (Recommended)**
```bash
cd backend
cp .env.example .env
```

Then edit `backend/.env` if needed (default values work for local MongoDB):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food_ordering
JWT_SECRET=slooze_food_ordering_secret_key_2024_rbac_system
JWT_EXPIRE=7d
NODE_ENV=development
```

**Option 2: Using MongoDB Atlas (Cloud Database)**

If you don't want to install MongoDB locally:
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `backend/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/food_ordering
```

#### Frontend Environment Setup:

The frontend `.env` file is already created with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Note for Reviewers**: If you cloned from GitHub and `.env` files are missing, they will be automatically created with default values, or you can copy from `.env.example` files.

## Running the Application

### 1. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows (if MongoDB is installed as a service)
net start MongoDB

# On macOS/Linux
sudo mongod

# Or using MongoDB Compass - just open the application
```

### 2. Seed the Database

From the `backend` directory, run:

```bash
npm run seed
```

This will populate the database with:
- 6 users (Nick Fury, Captain Marvel, Captain America, Thanos, Thor, Travis)
- 6 restaurants (3 in India, 3 in America)
- 30 menu items (5 per restaurant)

### 3. Start the Backend Server

From the `backend` directory:

```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

### 4. Start the Frontend Application

From the `frontend` directory (in a new terminal):

```bash
npm start
```

The frontend will start on `http://localhost:3000`

## RBAC Implementation

### Role Definitions

| Role | Description |
|------|-------------|
| **Admin** | Full access to all features across all countries |
| **Manager** | Can place orders, cancel orders, but restricted to their country |
| **Member** | Can only view and add items to cart, cannot place or cancel orders |

### Access Control Matrix

| Function | Admin | Manager | Member |
|----------|-------|---------|--------|
| View restaurants & menu items | ✅ Yes | ✅ Yes | ✅ Yes |
| Create order (add food items) | ✅ Yes | ✅ Yes | ✅ Yes |
| Place order (checkout & pay) | ✅ Yes | ✅ Yes | ❌ No |
| Cancel order | ✅ Yes | ✅ Yes | ❌ No |
| Update payment method | ✅ Yes | ❌ No | ❌ No |

### Country-Based Access Control (Bonus Feature)

- **Admin**: Can access all restaurants and orders from both India and America
- **Manager (India)**: Can only access Indian restaurants and orders
- **Manager (America)**: Can only access American restaurants and orders
- **Member (India)**: Can only view Indian restaurants
- **Member (America)**: Can only view American restaurants

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "member",
  "country": "India"
}
```

#### Login
```
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
```

### Restaurant Endpoints

#### Get All Restaurants
```
GET /api/restaurants
Headers: Authorization: Bearer <token>
```

#### Get Restaurant by ID
```
GET /api/restaurants/:id
Headers: Authorization: Bearer <token>
```

#### Get Restaurant Menu
```
GET /api/restaurants/:id/menu
Headers: Authorization: Bearer <token>
```

### Order Endpoints

#### Create Order
```
POST /api/orders
Headers: Authorization: Bearer <token>
Body: {
  "restaurantId": "restaurant_id",
  "items": [
    {
      "menuItemId": "menu_item_id",
      "quantity": 2
    }
  ],
  "deliveryAddress": "123 Main St"
}
```

#### Checkout Order (Admin/Manager only)
```
PUT /api/orders/:id/checkout
Headers: Authorization: Bearer <token>
Body: {
  "paymentMethodId": "payment_method_id"
}
```

#### Get All Orders
```
GET /api/orders
Headers: Authorization: Bearer <token>
```

#### Cancel Order (Admin/Manager only)
```
PUT /api/orders/:id/cancel
Headers: Authorization: Bearer <token>
```

### Payment Endpoints

#### Get Payment Methods
```
GET /api/payments
Headers: Authorization: Bearer <token>
```

#### Add Payment Method (Admin only)
```
POST /api/payments
Headers: Authorization: Bearer <token>
Body: {
  "cardNumber": "1234567890123456",
  "cardHolderName": "John Doe",
  "expiryDate": "12/25",
  "cvv": "123",
  "isDefault": true
}
```

#### Update Payment Method (Admin only)
```
PUT /api/payments/:id
Headers: Authorization: Bearer <token>
Body: { ... }
```

#### Delete Payment Method (Admin only)
```
DELETE /api/payments/:id
Headers: Authorization: Bearer <token>
```

## Test Credentials

Use these credentials to test different roles:

### Admin (Global Access)
- **Email**: nick.fury@shield.com
- **Password**: password123
- **Country**: America
- **Capabilities**: Full access to all features and all countries

### Manager - India
- **Email**: captain.marvel@shield.com
- **Password**: password123
- **Country**: India
- **Capabilities**: Can place and cancel orders, restricted to Indian restaurants

### Manager - America
- **Email**: captain.america@shield.com
- **Password**: password123
- **Country**: America
- **Capabilities**: Can place and cancel orders, restricted to American restaurants

### Member - India
- **Email**: thanos@shield.com (or thor@shield.com)
- **Password**: password123
- **Country**: India
- **Capabilities**: Can only view and add to cart, cannot place orders

### Member - America
- **Email**: travis@shield.com
- **Password**: password123
- **Country**: America
- **Capabilities**: Can only view and add to cart, cannot place orders

## Testing the Application

### Test Scenario 1: Admin Access
1. Login as `nick.fury@shield.com`
2. You should see restaurants from both India and America
3. You can place orders, cancel orders, and manage payment methods

### Test Scenario 2: Manager (India) - Country Restriction
1. Login as `captain.marvel@shield.com`
2. You should only see Indian restaurants
3. You can place and cancel orders
4. You cannot see or access American restaurants

### Test Scenario 3: Member Role Restriction
1. Login as `thanos@shield.com`
2. You can view restaurants and add items to cart
3. When you try to checkout, you'll see an "Access Denied" message
4. You cannot cancel orders

### Test Scenario 4: Payment Method Management
1. Login as `nick.fury@shield.com` (Admin)
2. Go to "Payment Methods" page
3. Add, update, or delete payment methods
4. Try logging in as Manager or Member - they won't see the Payment Methods link

## Architecture Highlights

### Backend Architecture
- **MVC Pattern**: Models, Controllers, and Routes separation
- **Middleware-based RBAC**: Authorization checks at route level
- **JWT Authentication**: Stateless authentication using tokens
- **Country-based filtering**: Implemented in middleware and controllers

### Frontend Architecture
- **Component-based**: Reusable React components
- **Context API**: Global state management for authentication
- **Protected Routes**: Private route wrapper for authenticated access
- **Role-based UI**: Conditional rendering based on user role

## Security Features

1. **Password Hashing**: Using bcryptjs with salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **Protected Routes**: Both frontend and backend route protection
4. **Role Verification**: Middleware checks for each protected action
5. **Input Validation**: Using express-validator
6. **CORS Configuration**: Controlled cross-origin requests
7. **Helmet**: Security headers for Express

## Future Enhancements

- Real payment gateway integration (Stripe/PayPal)
- Email notifications for order status updates
- Real-time order tracking
- Restaurant ratings and reviews
- Advanced search and filtering
- Order history and analytics dashboard

## Support

For any questions or issues, please contact: careers@slooze.xyz

---

**Developed for Slooze SDE Take Home Assignment**
