import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const MobileBottomNav = () => {
  const { itemCount } = useCart();
  const { isAuthenticated } = useAuth();

  const getStyle = ({ isActive }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.2rem',
    color: isActive ? 'var(--primary)' : 'var(--text-muted)',
    fontSize: '0.725rem',
    fontWeight: isActive ? '700' : '500',
    textDecoration: 'none',
    position: 'relative',
    flex: 1,
    padding: '0.4rem 0',
  });

  return (
    <div
      className="mobile-bottom-nav"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '62px',
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 100,
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.05)',
      }}
    >
      <NavLink to="/" style={getStyle}>
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/shop" style={getStyle}>
        <Compass size={20} />
        <span>Shop</span>
      </NavLink>

      <NavLink to="/cart" style={getStyle}>
        <div style={{ position: 'relative' }}>
          <ShoppingBag size={20} />
          {itemCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-8px',
                backgroundColor: 'var(--primary)',
                color: '#ffffff',
                fontSize: '0.6rem',
                fontWeight: '700',
                minWidth: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 2px',
              }}
            >
              {itemCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </NavLink>

      <NavLink to={isAuthenticated ? '/user/orders' : '/auth'} style={getStyle}>
        <User size={20} />
        <span>Account</span>
      </NavLink>
    </div>
  );
};

export default MobileBottomNav;
