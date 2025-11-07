import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderAPI, paymentAPI } from '../services/api';

const Checkout = () => {
  const { user, hasRole } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Check if user can place orders
    if (!hasRole(['admin', 'manager'])) {
      setError('Only Admin and Manager roles can place orders.');
      return;
    }

    // Load cart from localStorage
    const cartData = localStorage.getItem('cart');
    if (!cartData) {
      navigate('/');
      return;
    }

    setCart(JSON.parse(cartData));

    // Fetch payment methods
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const response = await paymentAPI.getAll();
      setPaymentMethods(response.data.data);

      // Select default payment method
      const defaultMethod = response.data.data.find((pm) => pm.isDefault);
      if (defaultMethod) {
        setSelectedPaymentMethod(defaultMethod._id);
      }
    } catch (err) {
      console.error('Failed to fetch payment methods:', err);
    }
  };

  const getTotalAmount = () => {
    if (!cart) return 0;
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCreateOrder = async () => {
    if (!deliveryAddress) {
      setError('Please enter delivery address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // First create the order (pending status)
      const orderResponse = await orderAPI.create({
        restaurantId: cart.restaurantId,
        items: cart.items,
        deliveryAddress,
      });

      const orderId = orderResponse.data.data._id;

      // Then checkout the order
      if (selectedPaymentMethod) {
        await orderAPI.checkout(orderId, selectedPaymentMethod);
        setSuccess('Order placed successfully!');
        localStorage.removeItem('cart');

        setTimeout(() => {
          navigate('/orders');
        }, 2000);
      } else {
        setError('Please select a payment method');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!hasRole(['admin', 'manager'])) {
    return (
      <div className="container">
        <div className="card">
          <div className="error-message">
            <h3>Access Denied</h3>
            <p>Only Admin and Manager roles can place orders and make payments.</p>
            <p>Member role can only add items to cart.</p>
            <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '15px' }}>
              Back to Restaurants
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!cart) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '20px' }}>Checkout</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div>
          <div className="card">
            <h2>Order Items</h2>
            {cart.items.map((item, index) => (
              <div key={index} className="cart-item">
                <div>
                  <h4>{item.name}</h4>
                  <p>
                    {typeof item.price === 'number' && item.price < 100
                      ? `$${item.price.toFixed(2)}`
                      : `₹${item.price}`}{' '}
                    x {item.quantity}
                  </p>
                </div>
                <p className="price">
                  {typeof item.price === 'number' && item.price < 100
                    ? `$${(item.price * item.quantity).toFixed(2)}`
                    : `₹${(item.price * item.quantity).toFixed(2)}`}
                </p>
              </div>
            ))}
          </div>

          <div className="card">
            <h2>Delivery Address</h2>
            <div className="form-group">
              <textarea
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter your delivery address"
                rows="4"
                required
              />
            </div>
          </div>

          <div className="card">
            <h2>Payment Method</h2>
            {paymentMethods.length === 0 ? (
              <p>No payment methods available. Please add a payment method first.</p>
            ) : (
              <div>
                {paymentMethods.map((pm) => (
                  <div key={pm._id} style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm._id}
                        checked={selectedPaymentMethod === pm._id}
                        onChange={() => setSelectedPaymentMethod(pm._id)}
                      />
                      <div>
                        <strong>{pm.cardHolderName}</strong>
                        <br />
                        <span style={{ fontSize: '14px', color: '#7f8c8d' }}>
                          **** **** **** {pm.cardNumber.slice(-4)}
                        </span>
                        {pm.isDefault && (
                          <span
                            style={{
                              marginLeft: '10px',
                              padding: '2px 8px',
                              backgroundColor: '#3498db',
                              color: 'white',
                              borderRadius: '3px',
                              fontSize: '10px',
                            }}
                          >
                            DEFAULT
                          </span>
                        )}
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ position: 'sticky', top: '20px', height: 'fit-content' }}>
          <h2>Order Summary</h2>

          <div style={{ marginTop: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Items:</span>
              <span>{cart.items.length}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
                paddingTop: '10px',
                borderTop: '1px solid #ecf0f1',
              }}
            >
              <strong>Total Amount:</strong>
              <strong className="price">
                {getTotalAmount() < 100
                  ? `$${getTotalAmount().toFixed(2)}`
                  : `₹${getTotalAmount().toFixed(2)}`}
              </strong>
            </div>
          </div>

          <button
            onClick={handleCreateOrder}
            className="btn btn-success"
            style={{ width: '100%', marginTop: '15px' }}
            disabled={loading || !selectedPaymentMethod || !deliveryAddress}
          >
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
