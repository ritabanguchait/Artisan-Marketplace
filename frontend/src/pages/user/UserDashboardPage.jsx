import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Package,
  DollarSign,
  Calendar,
  Save,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Lock,
} from 'lucide-react';
import UserSidebar from '../../components/dashboard/UserSidebar.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as authService from '../../services/authService.js';
import * as orderService from '../../services/orderService.js';

const UserDashboardPage = () => {
  const { user, updateUser } = useAuth();
  const [searchParams] = useSearchParams();
  const activeTabParam = searchParams.get('tab') || 'overview';

  // Stats state
  const [stats, setStats] = useState({ totalOrders: 0, totalSpent: 0 });
  const [loading, setLoading] = useState(true);

  // Profile form state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState(user?.addresses?.[0]?.address || '');
  const [city, setCity] = useState(user?.addresses?.[0]?.city || '');
  const [state, setState] = useState(user?.addresses?.[0]?.state || '');
  const [postalCode, setPostalCode] = useState(user?.addresses?.[0]?.postalCode || '');

  // Password form state
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Status feedback
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        setLoading(true);
        const orders = await orderService.getMyOrders();
        const totalOrders = orders.length;
        const totalSpent = orders
          .filter((o) => o.status !== 'Cancelled')
          .reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);
        setStats({ totalOrders, totalSpent });
      } catch (err) {
        console.error('Failed to load user stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserStats();
  }, []);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    try {
      setSaving(true);
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        addresses: [
          {
            fullName: name.trim(),
            phone: phone.trim(),
            address: street.trim(),
            city: city.trim(),
            state: state.trim(),
            postalCode: postalCode.trim(),
            isDefault: true,
          },
        ],
      };

      if (password) {
        if (password.length < 6) {
          setErrorMsg('New password must be at least 6 characters.');
          setSaving(false);
          return;
        }
        if (password !== confirmPassword) {
          setErrorMsg('Passwords do not match.');
          setSaving(false);
          return;
        }
        payload.password = password;
      }

      const updated = await authService.updateProfile(payload);
      updateUser(updated.user);
      setSuccessMsg('Profile and shipping details updated successfully!');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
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
        {/* Left Sidebar */}
        <UserSidebar />

        {/* Right Content Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Welcome & KPI Stat Cards */}
          <div
            className="card"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <h1 style={{ fontSize: '1.85rem', marginBottom: '0.4rem' }}>
              Hello, {user?.name || 'Artisan Collector'}!
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              Welcome to your personal artisan dashboard. Track orders, manage delivery addresses, and update security settings.
            </p>

            {loading ? (
              <LoadingSpinner text="Loading dashboard metrics..." />
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {/* Total Orders Metric */}
                <div
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Package size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase' }}>
                      Orders Placed
                    </span>
                    <p style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1.1' }}>
                      {stats.totalOrders}
                    </p>
                  </div>
                </div>

                {/* Total Spent Metric */}
                <div
                  style={{
                    backgroundColor: '#FEF3C7',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: '#D97706',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DollarSign size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#92400E', textTransform: 'uppercase' }}>
                      Total Spent
                    </span>
                    <p style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1.1' }}>
                      ${stats.totalSpent.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Member Since */}
                <div
                  style={{
                    backgroundColor: '#EEF2FF',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: '#4F46E5',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Calendar size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#3730A3', textTransform: 'uppercase' }}>
                      Community Member
                    </span>
                    <p style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.3' }}>
                      Active
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile & Address Settings Form */}
          <div
            className="card"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
              Profile & Shipping Settings
            </h2>

            {successMsg && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem',
                  backgroundColor: 'var(--status-delivered-bg)',
                  color: 'var(--status-delivered-text)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1.5rem',
                  fontSize: '0.9rem',
                }}
              >
                <CheckCircle2 size={18} />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem',
                  backgroundColor: 'var(--status-cancelled-bg)',
                  color: 'var(--status-cancelled-text)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1.5rem',
                  fontSize: '0.9rem',
                }}
              >
                <AlertCircle size={18} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Personal Details */}
              <div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                  Personal Information
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="form-control"
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Email Address (Read Only)</label>
                    <input
                      type="email"
                      disabled
                      value={email}
                      className="form-control"
                      style={{ backgroundColor: 'var(--bg-warm)', color: 'var(--text-muted)' }}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 555-0123"
                      className="form-control"
                    />
                  </div>
                </div>
              </div>

              {/* Default Address */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={18} /> Default Delivery Address
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Street Address</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. 42 Pine Crest Avenue"
                      className="form-control"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="form-control"
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">State / Region</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="State"
                        className="form-control"
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Postal Code</label>
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="Postal Code"
                        className="form-control"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Security / Password Change */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Lock size={18} /> Security (Change Password)
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                  Leave blank if you do not wish to change your current password.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                      className="form-control"
                    />
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary"
                style={{ alignSelf: 'flex-start', padding: '0.85rem 2rem', marginTop: '0.5rem' }}
              >
                <Save size={18} /> {saving ? 'Saving Changes...' : 'Save Settings'}
              </button>
            </form>
          </div>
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

export default UserDashboardPage;
