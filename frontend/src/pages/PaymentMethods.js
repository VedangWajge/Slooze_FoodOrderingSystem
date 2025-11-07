import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../services/api';

const PaymentMethods = () => {
  const { hasRole } = useAuth();
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvv: '',
    isDefault: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const response = await paymentAPI.getAll();
      setPaymentMethods(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch payment methods');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await paymentAPI.add(formData);
      setSuccess('Payment method added successfully');
      setShowAddForm(false);
      setFormData({
        cardNumber: '',
        cardHolderName: '',
        expiryDate: '',
        cvv: '',
        isDefault: false,
      });
      fetchPaymentMethods();

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add payment method');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this payment method?')) {
      return;
    }

    try {
      await paymentAPI.delete(id);
      setSuccess('Payment method deleted successfully');
      fetchPaymentMethods();

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete payment method');
    }
  };

  if (!hasRole(['admin'])) {
    return (
      <div className="container">
        <div className="card">
          <div className="error-message">
            <h3>Access Denied</h3>
            <p>Only Admin role can manage payment methods.</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading payment methods...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Payment Methods</h1>
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-primary">
          {showAddForm ? 'Cancel' : '+ Add Payment Method'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {showAddForm && (
        <div className="card">
          <h2>Add Payment Method</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Card Holder Name</label>
              <input
                type="text"
                name="cardHolderName"
                value={formData.cardHolderName}
                onChange={handleChange}
                required
                placeholder="Enter card holder name"
              />
            </div>

            <div className="form-group">
              <label>Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                required
                pattern="[0-9]{16}"
                placeholder="1234567890123456"
                maxLength="16"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Expiry Date</label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  required
                  placeholder="MM/YY"
                  pattern="[0-9]{2}/[0-9]{2}"
                  maxLength="5"
                />
              </div>

              <div className="form-group">
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{3,4}"
                  placeholder="123"
                  maxLength="4"
                />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleChange} />
                Set as default payment method
              </label>
            </div>

            <button type="submit" className="btn btn-success">
              Add Payment Method
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Your Payment Methods</h2>

        {paymentMethods.length === 0 ? (
          <p>No payment methods added yet.</p>
        ) : (
          <div>
            {paymentMethods.map((pm) => (
              <div
                key={pm._id}
                style={{
                  padding: '15px',
                  borderBottom: '1px solid #ecf0f1',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h4>{pm.cardHolderName}</h4>
                  <p style={{ fontSize: '14px', color: '#7f8c8d' }}>
                    **** **** **** {pm.cardNumber.slice(-4)}
                  </p>
                  <p style={{ fontSize: '12px', color: '#95a5a6' }}>Expires: {pm.expiryDate}</p>
                  {pm.isDefault && (
                    <span
                      style={{
                        padding: '3px 8px',
                        backgroundColor: '#3498db',
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '10px',
                      }}
                    >
                      DEFAULT
                    </span>
                  )}
                </div>
                <button onClick={() => handleDelete(pm._id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethods;
