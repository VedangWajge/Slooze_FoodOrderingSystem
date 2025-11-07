import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { restaurantAPI } from '../services/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRestaurantAndMenu();
  }, [id]);

  const fetchRestaurantAndMenu = async () => {
    try {
      const [restaurantRes, menuRes] = await Promise.all([
        restaurantAPI.getById(id),
        restaurantAPI.getMenu(id),
      ]);

      setRestaurant(restaurantRes.data.data);
      setMenuItems(menuRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (menuItem) => {
    const existingItem = cart.find((item) => item.menuItemId === menuItem._id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.menuItemId === menuItem._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          menuItemId: menuItem._id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: 1,
        },
      ]);
    }
  };

  const removeFromCart = (menuItemId) => {
    setCart(cart.filter((item) => item.menuItemId !== menuItemId));
  };

  const updateQuantity = (menuItemId, delta) => {
    setCart(
      cart
        .map((item) =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Store cart data in localStorage
    localStorage.setItem('cart', JSON.stringify({ restaurantId: id, items: cart }));
    navigate('/checkout');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginBottom: '20px' }}>
        ← Back to Restaurants
      </button>

      {restaurant && (
        <div className="card">
          <h1>{restaurant.name}</h1>
          <p>{restaurant.description}</p>
          <p>
            <strong>Cuisine:</strong> {restaurant.cuisine} | <strong>Country:</strong> {restaurant.country}
          </p>
          <p className="rating">⭐ {restaurant.rating}</p>
          <p style={{ fontSize: '14px', color: '#95a5a6' }}>{restaurant.address}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div className="card">
          <h2>Menu Items</h2>
          {menuItems.length === 0 ? (
            <p>No menu items available.</p>
          ) : (
            <div>
              {menuItems.map((item) => (
                <div key={item._id} className="menu-item">
                  <div className="menu-item-info">
                    <h4>
                      {item.name} {item.isVegetarian && '🌱'}
                    </h4>
                    <p>{item.description}</p>
                    <p className="price">
                      {typeof item.price === 'number' && item.price < 100
                        ? `$${item.price.toFixed(2)}`
                        : `₹${item.price}`}
                    </p>
                    <p style={{ fontSize: '12px', color: '#95a5a6' }}>{item.category}</p>
                  </div>
                  <button onClick={() => addToCart(item)} className="btn btn-primary">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ position: 'sticky', top: '20px', height: 'fit-content' }}>
          <h2>Cart ({cart.length})</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.menuItemId} className="cart-item">
                  <div>
                    <h4>{item.name}</h4>
                    <p className="price">
                      {typeof item.price === 'number' && item.price < 100
                        ? `$${item.price.toFixed(2)}`
                        : `₹${item.price}`}{' '}
                      x {item.quantity}
                    </p>
                  </div>
                  <div className="cart-actions">
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.menuItemId, -1)} className="quantity-btn">
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.menuItemId, 1)} className="quantity-btn">
                        +
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.menuItemId)} className="btn btn-danger">
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ecf0f1' }}>
                <h3>
                  Total:{' '}
                  {getTotalAmount() < 100
                    ? `$${getTotalAmount().toFixed(2)}`
                    : `₹${getTotalAmount().toFixed(2)}`}
                </h3>
                <button
                  onClick={proceedToCheckout}
                  className="btn btn-success"
                  style={{ width: '100%', marginTop: '15px' }}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
