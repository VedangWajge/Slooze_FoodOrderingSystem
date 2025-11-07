import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';

const Orders = () => {
  const { hasRole } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getAll();
      setOrders(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      await orderAPI.cancel(orderId);
      setSuccess('Order cancelled successfully');
      fetchOrders(); // Refresh orders

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel order');
      setTimeout(() => setError(''), 3000);
    }
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '20px' }}>My Orders</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {orders.length === 0 ? (
        <div className="card">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>{order.restaurantId?.name || 'Restaurant'}</h3>
                  <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
                    Order ID: {order._id}
                  </p>
                  <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
                    Date: {new Date(order.createdAt).toLocaleDateString()} at{' '}
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <span className={`order-status status-${order.status}`}>{order.status}</span>
              </div>

              <div>
                <h4 style={{ marginBottom: '10px' }}>Order Items:</h4>
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                      padding: '10px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '4px',
                    }}
                  >
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span className="price">
                      {typeof item.price === 'number' && item.price < 100
                        ? `$${(item.price * item.quantity).toFixed(2)}`
                        : `₹${(item.price * item.quantity).toFixed(2)}`}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '15px',
                  paddingTop: '15px',
                  borderTop: '1px solid #ecf0f1',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <p style={{ marginBottom: '5px' }}>
                    <strong>Delivery Address:</strong> {order.deliveryAddress}
                  </p>
                  {order.paymentMethod && (
                    <p style={{ marginBottom: '5px' }}>
                      <strong>Payment:</strong> {order.paymentMethod.cardHolderName} (
                      {order.paymentMethod.cardNumber})
                    </p>
                  )}
                  <p>
                    <strong>Country:</strong> {order.country}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                  <h3 className="price">
                    Total:{' '}
                    {typeof order.totalAmount === 'number' && order.totalAmount < 1000
                      ? `$${order.totalAmount.toFixed(2)}`
                      : `₹${order.totalAmount.toFixed(2)}`}
                  </h3>

                  {hasRole(['admin', 'manager']) &&
                    order.status !== 'cancelled' &&
                    order.status !== 'delivered' && (
                      <button onClick={() => handleCancelOrder(order._id)} className="btn btn-danger">
                        Cancel Order
                      </button>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
