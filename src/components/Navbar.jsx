import React from 'react';
import { ShoppingCart, Menu as MenuIcon, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ toggleSidebar }) => {
  const { cartCount, toggleCart } = useCart();

  return (
    <header className="navbar glass-panel">
      <div className="navbar-container container">
        <div className="navbar-left">
          <button className="icon-btn mobile-menu-btn" onClick={toggleSidebar}>
            <MenuIcon size={24} />
          </button>
          <a href="/" className="logo">
            <span className="logo-flame">🔥</span>
            Distrito <span className="logo-highlight">Grill</span>
          </a>
        </div>
        
        <div className="navbar-right">
          <button className="icon-btn user-btn">
            <User size={20} />
            <span className="hidden-mobile">Mi Cuenta</span>
          </button>
          <button className="cart-btn" onClick={toggleCart}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
