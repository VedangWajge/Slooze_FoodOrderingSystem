import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <h1>🍽️ Food Ordering</h1>
        </Link>

        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/">Restaurants</Link>
              <Link to="/orders">My Orders</Link>
              {user.role === 'admin' && <Link to="/payments">Payment Methods</Link>}

              <div className="user-info">
                <span>{user.name}</span>
                <span className="user-badge">
                  {user.role} - {user.country}
                </span>
                <button onClick={handleLogout} className="btn btn-danger">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
