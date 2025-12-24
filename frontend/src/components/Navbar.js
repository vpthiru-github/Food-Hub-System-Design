import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';
import { FiLogOut, FiShoppingCart, FiHome, FiSearch, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const authContext = useContext(AuthContext);
  const cartContext = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    authContext.logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo" style={{ color: 'white', textDecoration: 'none' }}>
            🍔 FoodHub
          </Link>
          
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/restaurants">Restaurants</Link></li>
            {authContext.isAuthenticated ? (
              <>
                <li><Link to="/profile"><FiUser /> Profile</Link></li>
                <li><Link to="/orders"><FiHome /> Orders</Link></li>
                <li><Link to="/cart">
                  <FiShoppingCart /> Cart {cartContext.itemCount > 0 && `(${cartContext.itemCount})`}
                </Link></li>
                <li><button onClick={handleLogout} className="btn btn-secondary">
                  <FiLogOut /> Logout
                </button></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/signup">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
