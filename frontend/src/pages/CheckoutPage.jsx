import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Package,
  ArrowRight,
  Info,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import * as orderService from '../services/orderService.js';

const CheckoutPage = () => {
  const { cartItems, subtotal, shipping, grandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form state pre-populated with user details
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.addresses?.[0]?.address || '');
  const [city, setCity] = useState(user?.addresses?.[0]?.city || '');
  const [state, setState] = useState(user?.addresses?.[0]?.state || '');
  const [postalCode, setPostalCode] = useState(user?.addresses?.[0]?.postalCode || '');

  // Submission state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setErrorMsg('Please provide complete shipping address details.');
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      setErrorMsg('Your shopping cart is empty.');
      return;
    }

    try {
      setLoading(true);

      const payload = {
        orderItems: cartItems.map((item) => ({
          product: item.product,
          quantity: item.quantity,
          name: item.name,
          image: item.image,
          price: item.price,
        })),
        shippingAddress: {
          fullName: fullName.trim(),
          email: email.trim() || user?.email,
          phone: phone.trim() || user?.phone || '',
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          postalCode: postalCode.trim(),
        },
        paymentMethod: 'Demo Payment',
      };

      const order = await orderService.createOrder(payload);
      setPlacedOrder(order);
      clearCart();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If order was successfully placed, show Confirmation screen
  if (placedOrder) {
    return (
      <div className="container" style={{ padding: '5rem 1rem', maxWidth: '640px' }}>
        <div
          className="card"
          style={{
            padding: '3rem 2.5rem',
            textAlign: 'center',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--status-delivered-bg)',
              color: 'var(--status-delivered-text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
            }}
          >
            <CheckCircle2 size={40} />
          </div>

          <span
            style={{
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              fontSize: '0.85rem',
              fontWeight: '700',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              display: 'inline-block',
              marginBottom: '1rem',
            }}
          >
            Order Confirmed: {placedOrder.orderNumber}
          </span>

          <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Thank You for Your Order!</h1>
          <p style={{ color: 'var(--text-body)', lineHeight: '1.6', marginBottom: '2rem' }}>
            We've received your order and notified the artisan workshops. Your handcrafted pieces will be carefully prepared and packaged.
          </p>

          <div
            style={{
              backgroundColor: 'var(--bg-warm)',
              borderRadius: 'var(--radius-sm)',
              padding: '1.25rem',
              textAlign: 'left',
              fontSize: '0.875rem',
              marginBottom: '2rem',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Status:</span>
              <span style={{ fontWeight: '700', color: 'var(--status-pending-text)' }}>
                {placedOrder.status}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Total Amount:</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                ${Number(placedOrder.totalPrice).toFixed(2)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Delivering to:</span>
              <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                {placedOrder.shippingAddress?.address}, {placedOrder.shippingAddress?.city}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/user/orders" className="btn btn-primary" style={{ padding: '0.85rem 1.75rem' }}>
              <Package size={18} /> View My Orders
            </Link>
            <Link to="/shop" className="btn btn-outline" style={{ padding: '0.85rem 1.5rem' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If cart is empty and user visits /checkout directly
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>No Items to Checkout</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Please add handcrafted items to your shopping bag before proceeding to checkout.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Header (Screen 7) */}
      <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.25rem' }}>Checkout</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Please fill in your shipping details to complete the order.
        </p>
      </div>

      {errorMsg && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.85rem 1.25rem',
            backgroundColor: 'var(--status-cancelled-bg)',
            color: 'var(--status-cancelled-text)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Split Layout: Shipping Form (Left) + Order Summary (Right) */}
      <form onSubmit={handlePlaceOrder}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 380px',
            gap: '2.5rem',
            alignItems: 'start',
          }}
          className="checkout-layout"
        >
          {/* Left: Shipping Information Form (Screen 7) */}
          <div
            className="card"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
              Shipping Information
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Full Name */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="form-control"
                />
              </div>

              {/* Email & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Street Address */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your street address, apartment, suite"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-control"
                />
              </div>

              {/* City, State, Postal Code */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">State / Province</label>
                  <input
                    type="text"
                    placeholder="Enter state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Postal Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="Postal code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Notice Banner (Screen 7) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  marginTop: '0.75rem',
                  lineHeight: '1.5',
                }}
              >
                <Info size={20} flexShrink={0} />
                <span>
                  <strong>Demo Checkout Notice:</strong> This is a portfolio demonstration checkout. No real card will be charged, and order inventory is live.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Order Review Sidebar (Screen 7) */}
          <div
            className="card"
            style={{
              padding: '1.75rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
              position: 'sticky',
              top: '90px',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-light)', marginBottom: '1.25rem' }}>
              Order Review
            </h3>

            {/* Mini Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '240px', overflowY: 'auto', marginBottom: '1.25rem' }}>
              {cartItems.map((item) => (
                <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.name}
                    </p>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      Qty: {item.quantity} × ${Number(item.price).toFixed(2)}
                    </span>
                  </div>
                  <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal:</span>
                <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Shipping:</span>
                <span style={{ fontWeight: '600', color: shipping === 0 ? 'var(--primary)' : 'var(--text-main)' }}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '2px solid var(--border)',
                  paddingTop: '0.85rem',
                  fontSize: '1.15rem',
                  marginTop: '0.35rem',
                }}
              >
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Total:</span>
                <span style={{ fontWeight: '800', fontSize: '1.35rem', color: 'var(--primary)' }}>
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Place Order CTA Button (Screen 7) */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-block"
              style={{ padding: '0.95rem', fontSize: '1rem', marginTop: '1.25rem' }}
            >
              {loading ? 'Processing Order...' : 'Place Order (Demo Payment)'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginTop: '0.85rem', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
              <ShieldCheck size={14} color="var(--primary)" />
              <span>Instant order generation & inventory update</span>
            </div>
          </div>
        </div>
      </form>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CheckoutPage;
