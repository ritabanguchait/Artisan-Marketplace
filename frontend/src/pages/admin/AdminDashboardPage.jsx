import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import AdminSidebar from '../../components/dashboard/AdminSidebar.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import * as orderService from '../../services/orderService.js';

const AdminDashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const stats = await orderService.getDashboardStats();
        setData(stats);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'badge-delivered';
      case 'Processing':
        return 'badge-processing';
      case 'Shipped':
        return 'badge-shipped';
      case 'Cancelled':
        return 'badge-cancelled';
      default:
        return 'badge-pending';
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="dashboard-layout"
      >
        {/* Left: Admin Sidebar */}
        <AdminSidebar />

        {/* Right: Dashboard Main Overview Panel (Screen 9) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Dashboard Overview</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
                Real-time performance metrics and store activity.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/admin/products" className="btn btn-primary btn-sm">
                Manage Products
              </Link>
            </div>
          </div>

          {loading || !data ? (
            <LoadingSpinner text="Compiling executive metrics..." />
          ) : (
            <>
              {/* Top 4 KPI Metric Cards (Screen 9) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {/* 1. Total Products */}
                <div
                  style={{
                    backgroundColor: '#E8F3EE',
                    border: '1px solid rgba(30, 62, 51, 0.12)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Total Products
                  </span>
                  <p style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.35rem', lineHeight: '1' }}>
                    {data.stats.totalProducts}
                  </p>
                </div>

                {/* 2. Total Users */}
                <div
                  style={{
                    backgroundColor: '#ECFDF5',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#047857', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Total Users
                  </span>
                  <p style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.35rem', lineHeight: '1' }}>
                    {data.stats.totalUsers}
                  </p>
                </div>

                {/* 3. Total Orders */}
                <div
                  style={{
                    backgroundColor: '#FFF7ED',
                    border: '1px solid rgba(249, 115, 22, 0.2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#C2410C', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Total Orders
                  </span>
                  <p style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.35rem', lineHeight: '1' }}>
                    {data.stats.totalOrders}
                  </p>
                </div>

                {/* 4. Total Revenue */}
                <div
                  style={{
                    backgroundColor: '#F0FDF4',
                    border: '1px solid rgba(34, 197, 94, 0.2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Total Revenue
                  </span>
                  <p style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.35rem', lineHeight: '1' }}>
                    ${Number(data.stats.totalRevenue).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              {/* Middle Section: Sales Overview Chart (Left) + Recent Orders Table (Right) (Screen 9) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '1.75rem',
                  alignItems: 'start',
                }}
              >
                {/* Left: Sales Overview Chart Widget (Screen 9) */}
                <div
                  className="card"
                  style={{
                    padding: '1.75rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.15rem' }}>Sales Overview</h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Monthly Revenue Trend (Jan – Jun)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontWeight: '600', fontSize: '0.85rem' }}>
                      <TrendingUp size={16} /> +18.4%
                    </div>
                  </div>

                  {/* SVG Line / Area Graph */}
                  <div style={{ width: '100%', height: '220px', position: 'relative' }}>
                    <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                      {/* Grid Lines */}
                      <line x1="0" y1="40" x2="500" y2="40" stroke="#F0EEE9" strokeWidth="1" />
                      <line x1="0" y1="90" x2="500" y2="90" stroke="#F0EEE9" strokeWidth="1" />
                      <line x1="0" y1="140" x2="500" y2="140" stroke="#F0EEE9" strokeWidth="1" />
                      <line x1="0" y1="190" x2="500" y2="190" stroke="#E7E5DF" strokeWidth="1.5" />

                      {/* Y Axis Labels */}
                      <text x="-35" y="45" fontSize="11" fill="#A0AEC0">3K</text>
                      <text x="-35" y="95" fontSize="11" fill="#A0AEC0">2K</text>
                      <text x="-35" y="145" fontSize="11" fill="#A0AEC0">1K</text>
                      <text x="-35" y="195" fontSize="11" fill="#A0AEC0">0</text>

                      {/* Area Fill Gradient */}
                      <defs>
                        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1E3E33" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#1E3E33" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Area Path */}
                      <path
                        d="M 20 150 Q 100 130, 180 145 T 340 85 T 480 50 L 480 190 L 20 190 Z"
                        fill="url(#salesGrad)"
                      />

                      {/* Main Smooth Line */}
                      <path
                        d="M 20 150 Q 100 130, 180 145 T 340 85 T 480 50"
                        fill="none"
                        stroke="#1E3E33"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Data Dots */}
                      <circle cx="20" cy="150" r="4.5" fill="#1E3E33" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="110" cy="130" r="4.5" fill="#1E3E33" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="190" cy="145" r="4.5" fill="#1E3E33" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="280" cy="115" r="4.5" fill="#1E3E33" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="370" cy="85" r="4.5" fill="#1E3E33" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="480" cy="50" r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
                    </svg>

                    {/* X Axis Months */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>
                  </div>
                </div>

                {/* Right: Recent Orders Widget (Screen 9) */}
                <div
                  className="card"
                  style={{
                    padding: '1.75rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.15rem' }}>Recent Orders</h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Latest transactions across the platform</span>
                    </div>
                    <Link
                      to="/admin/orders"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        color: 'var(--primary)',
                      }}
                    >
                      View All <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="table-responsive">
                    <table className="data-table" style={{ fontSize: '0.85rem' }}>
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentOrders?.slice(0, 5).map((order) => (
                          <tr key={order._id}>
                            <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                              #{order.orderNumber}
                            </td>
                            <td style={{ color: 'var(--text-body)', whiteSpace: 'nowrap' }}>
                              {order.shippingAddress?.fullName || order.user?.name || 'Customer'}
                            </td>
                            <td>
                              <span className={`badge ${getStatusBadge(order.status)}`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .dashboard-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboardPage;
