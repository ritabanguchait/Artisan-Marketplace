import React, { useState, useEffect } from 'react';
import { User, ShieldCheck, Check, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/dashboard/AdminSidebar.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import API from '../../services/api.js';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');

  const loadUsers = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/users');
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await API.put(`/users/${userId}/role`, { role: newRole });
      setStatusMsg(`User role updated to ${newRole}`);
      loadUsers();
      setTimeout(() => setStatusMsg(''), 3000);
    } catch (err) {
      alert(err.message || 'Failed to update user role');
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
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <h1 style={{ fontSize: '1.85rem', marginBottom: '0.25rem' }}>User Management</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              View all registered customer accounts and configure administrative roles.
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

          {loading ? (
            <LoadingSpinner text="Retrieving registered users..." />
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th style={{ textAlign: 'center' }}>Change Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => {
                    const formattedDate = new Date(u.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });

                    return (
                      <tr key={u._id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <div
                              style={{
                                width: '34px',
                                height: '34px',
                                borderRadius: '50%',
                                backgroundColor: u.role === 'admin' ? 'var(--primary)' : 'var(--primary-light)',
                                color: u.role === 'admin' ? '#FFFFFF' : 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '700',
                                fontSize: '0.8rem',
                              }}
                            >
                              {u.name?.charAt(0).toUpperCase()}
                            </div>
                            <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                              {u.name}
                            </span>
                          </div>
                        </td>
                        <td style={{ color: 'var(--text-body)', fontSize: '0.875rem' }}>
                          {u.email}
                        </td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                          {u.phone || '—'}
                        </td>
                        <td>
                          <span
                            className="badge"
                            style={{
                              backgroundColor: u.role === 'admin' ? 'var(--primary-light)' : 'var(--surface-alt)',
                              color: u.role === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {u.role === 'admin' ? 'Administrator' : 'Customer'}
                          </span>
                        </td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          {formattedDate}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u._id, e.target.value)}
                            style={{
                              padding: '0.3rem 0.6rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border)',
                              fontSize: '0.8rem',
                              fontWeight: '600',
                              backgroundColor: 'var(--surface)',
                              color: 'var(--text-main)',
                              cursor: 'pointer',
                              outline: 'none',
                            }}
                          >
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                          </select>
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

export default AdminUsersPage;
