import React, { useState, useEffect } from 'react';
import { Eye, PackageOpen } from 'lucide-react';
import UserSidebar from '../../components/dashboard/UserSidebar.jsx';
import OrderDetailsModal from '../../components/dashboard/OrderDetailsModal.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import * as orderService from '../../services/orderService.js';

const UserOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState('All Orders');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusTabs = ['All Orders', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await orderService.getMyOrders(activeStatus);
        setOrders(data);
      } catch (err) {
        console.error('Failed to load user orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [activeStatus]);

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
        {/* Left: Customer Sidebar (Screen 8) */}
        <UserSidebar />

        {/* Right: My Orders Content Panel (Screen 8) */}
        <div
          className="card"
          style={{
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
          }}
        >
          {/* Title */}
          <h1 style={{ fontSize: '1.85rem', marginBottom: '1.5rem' }}>My Orders</h1>

          {/* Status Tabs Filter (Screen 8) */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
              marginBottom: '1.75rem',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            {statusTabs.map((status) => {
              const isActive = activeStatus === status;
              return (
                <button
                  key={status}
                  onClick={() => setActiveStatus(status)}
                  style={{
                    padding: '0.45rem 1.1rem',
                    borderRadius: 'var(--radius-full)',
                    border: 'none',
                    backgroundColor: isActive ? 'var(--primary)' : 'var(--bg-warm)',
                    color: isActive ? '#FFFFFF' : 'var(--text-body)',
                    fontWeight: isActive ? '700' : '500',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {/* Orders Table */}
          {loading ? (
            <LoadingSpinner text="Retrieving order history..." />
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto',
                }}
              >
                <PackageOpen size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>No Orders Found</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                There are no orders matching the "{activeStatus}" status filter.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="desktop-table-view table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      });

                      return (
                        <tr key={order._id}>
                          {/* Order ID */}
                          <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                            #{order.orderNumber}
                          </td>

                          {/* Date */}
                          <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            {formattedDate}
                          </td>

                          {/* Total */}
                          <td style={{ fontWeight: '700', color: 'var(--primary)' }}>
                            ${Number(order.totalPrice).toFixed(2)}
                          </td>

                          {/* Status */}
                          <td>
                            <span className={`badge ${getStatusBadge(order.status)}`}>
                              {order.status}
                            </span>
                          </td>

                          {/* Actions */}
                          <td style={{ textAlign: 'center' }}>
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="btn btn-outline btn-sm"
                              style={{ padding: '0.35rem 0.85rem' }}
                            >
                              <Eye size={14} /> View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card Stack View (Screen 12 Benchmark) */}
              <div className="mobile-cards-view">
                {orders.map((order) => {
                  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });
                  const firstItem = order.orderItems?.[0];

                  return (
                    <div
                      key={order._id}
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    >
                      {/* Card Header: Order # & Badge */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontWeight: '800', fontSize: '1.05rem', color: 'var(--text-main)' }}>
                            #{order.orderNumber}
                          </span>
                          <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {formattedDate}
                          </span>
                        </div>
                        <span className={`badge ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </div>

                      {/* Items Preview */}
                      {firstItem && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', backgroundColor: 'var(--bg-warm)', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
                          {firstItem.image && (
                            <img
                              src={firstItem.image}
                              alt={firstItem.name}
                              style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                            />
                          )}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {firstItem.name}
                            </p>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {order.orderItems.length > 1
                                ? `+ ${order.orderItems.length - 1} more item(s)`
                                : `Qty: ${firstItem.quantity}`}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Card Footer: Total & CTA */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Amount</span>
                          <p style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--primary)' }}>
                            ${Number(order.totalPrice).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '0.5rem 1.25rem' }}
                        >
                          <Eye size={15} /> View Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Order Details Inspection Modal */}
      {selectedOrder && (
        <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}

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

export default UserOrdersPage;
