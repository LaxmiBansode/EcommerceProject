import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout, cartCount }) => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">E-Commerce Store</Link>
      </div>
      
      <div className="nav-links">
        {user ? (
          <>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Products
            </Link>
            
            <Link 
              to="/cart" 
              className={location.pathname === '/cart' ? 'active' : ''}
            >
              Cart ({cartCount})
            </Link>
            
            <Link 
              to="/orders" 
              className={location.pathname === '/orders' ? 'active' : ''}
            >
              {user.role === 'ADMIN' ? 'All Orders' : 'My Orders'}
            </Link>
            
            <div className="user-info">
              <span>Welcome, {user.username} ({user.role})</span>
              <button onClick={onLogout} className="logout-btn">Logout</button>
            </div>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;