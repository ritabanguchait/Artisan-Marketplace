import React, { useState, useEffect } from 'react';
import { Eye, Check, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/dashboard/AdminSidebar.jsx';
import OrderDetailsModal from '../../components/dashboard/OrderDetailsModal.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import * as orderService from '../../services/orderService.js';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState('All Orders');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const statusTabs = ['All Orders', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const allowedStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrders(activeStatus);
      setOrders(data);
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [activeStatus]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setStatusMsg(`Order status updated to ${newStatus}`);
      loadOrders();
      setTimeout(() => setStatusMsg(''), 3000);
    } catch (err) {
      alert(err.message || 'Failed to update order status');
    }
  };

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
        <AdminSidebar />

        {/* Right Content Panel */}
        <div
          className="card"
          style={{
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <h1 style={{ fontSize: '1.85rem', marginBottom: '0.25rem' }}>Order Management</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Track customer orders, manage fulfillment stages, and update shipment delivery statuses.
            </p>
          </div>

          {statusMsg && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--status-delivered-bg)',
                color: 'var(--status-delivered-text)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.25rem',
                fontSize: '0.875rem',
              }}
            >
              <Check size={16} /> <span>{statusMsg}</span>
            </div>
          )}

          {/* Status Filter Tabs */}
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
            <LoadingSpinner text="Retrieving orders..." />
          ) : orders.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              No orders found matching the "{activeStatus}" filter.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Update Status</th>
                    <th style={{ textAlign: 'center' }}>Details</th>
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
                        <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                          #{order.orderNumber}
                        </td>
                        <td>
                          <span style={{ fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>
                            {order.shippingAddress?.fullName || order.user?.name}
                          </span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {order.shippingAddress?.email || order.user?.email}
                          </span>
                        </td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                          {formattedDate}
                        </td>
                        <td style={{ fontWeight: '700', color: 'var(--primary)', whiteSpace: 'nowrap' }}>
                          ${Number(order.totalPrice).toFixed(2)}
                        </td>
                        <td>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            style={{
                              padding: '0.35rem 0.65rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border)',
                              backgroundColor: 'var(--surface)',
                              fontSize: '0.825rem',
                              fontWeight: '600',
                              color: 'var(--text-main)',
                              cursor: 'pointer',
                              outline: 'none',
                            }}
                          >
                            {allowedStatuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.3rem 0.65rem' }}
                          >
                            <Eye size={13} /> View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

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

export default AdminOrdersPage;
