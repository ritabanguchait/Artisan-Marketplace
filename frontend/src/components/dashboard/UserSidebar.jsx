import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  User,
  MapPin,
  Heart,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const UserSidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getLinkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    fontWeight: isActive ? '700' : '500',
    backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
    color: isActive ? 'var(--primary)' : 'var(--text-body)',
    textDecoration: 'none',
    transition: 'all 0.15s ease-in-out',
  });

  return (
    <aside
      className="card"
      style={{
        padding: '1.75rem 1.25rem',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem',
      }}
    >
      {/* User Avatar & Identity (Screen 8) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div
          style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '1.2rem',
            flexShrink: 0,
          }}
        >
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: '700',
              color: 'var(--text-main)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {user?.name || 'Customer'}
          </h3>
          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {user?.email || 'customer@example.com'}
          </p>
        </div>
      </div>

      {/* Navigation Links (Screen 8) */}
      <nav className="dashboard-sidebar-nav no-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <NavLink to="/user/dashboard" style={getLinkStyle} end>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/user/orders" style={getLinkStyle}>
          <Package size={18} />
          <span>Orders</span>
        </NavLink>

        <NavLink to="/user/dashboard?tab=profile" style={getLinkStyle}>
          <User size={18} />
          <span>Profile</span>
        </NavLink>

        <NavLink to="/user/dashboard?tab=addresses" style={getLinkStyle}>
          <MapPin size={18} />
          <span>Addresses</span>
        </NavLink>

        <NavLink to="/shop" style={getLinkStyle}>
          <Heart size={18} />
          <span>Discover Crafts</span>
        </NavLink>

        <button
          onClick={handleLogout}
          className="sidebar-logout-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: '#EF4444',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
            marginTop: '0.5rem',
            borderTop: '1px solid var(--border-light)',
            width: '100%',
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </nav>

      <style>{`
        @media (max-width: 860px) {
          .dashboard-sidebar-nav {
            flex-direction: row !important;
            overflow-x: auto !important;
            padding-bottom: 0.25rem !important;
            gap: 0.5rem !important;
          }
          .dashboard-sidebar-nav a {
            white-space: nowrap !important;
            padding: 0.5rem 0.85rem !important;
            font-size: 0.825rem !important;
          }
          .sidebar-logout-btn {
            width: auto !important;
            white-space: nowrap !important;
            margin-top: 0 !important;
            border-top: none !important;
            padding: 0.5rem 0.85rem !important;
          }
        }
      `}</style>
    </aside>
  );
};

export default UserSidebar;
