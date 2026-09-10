import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Users,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const AdminSidebar = () => {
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
      {/* Admin Identity Header (Screen 9) */}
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
          <ShieldCheck size={24} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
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
              Admin Portal
            </h3>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>
            {user?.name || 'Administrator'}
          </p>
        </div>
      </div>

      {/* Admin Nav Links (Screens 9, 10, 11) */}
      <nav className="dashboard-sidebar-nav no-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <NavLink to="/admin/dashboard" style={getLinkStyle}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/products" style={getLinkStyle}>
          <Package size={18} />
          <span>Products</span>
        </NavLink>

        <NavLink to="/admin/categories" style={getLinkStyle}>
          <Layers size={18} />
          <span>Categories</span>
        </NavLink>

        <NavLink to="/admin/orders" style={getLinkStyle}>
          <ShoppingBag size={18} />
          <span>Orders</span>
        </NavLink>

        <NavLink to="/admin/users" style={getLinkStyle}>
          <Users size={18} />
          <span>Users</span>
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

export default AdminSidebar;
