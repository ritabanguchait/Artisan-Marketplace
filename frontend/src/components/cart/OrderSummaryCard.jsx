import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';

const OrderSummaryCard = ({ showCheckoutBtn = true }) => {
  const { subtotal, shipping, grandTotal, itemCount } = useCart();

  return (
    <div
      className="card"
      style={{
        padding: '1.75rem',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        position: 'sticky',
        top: '90px',
      }}
    >
      <h3 style={{ fontSize: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-light)' }}>
        Order Summary
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.925rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Items ({itemCount}):</span>
          <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>${subtotal.toFixed(2)}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Shipping:</span>
          <span style={{ fontWeight: '600', color: shipping === 0 ? 'var(--primary)' : 'var(--text-main)' }}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </span>
        </div>

        {subtotal < 100 && (
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', backgroundColor: 'var(--bg-warm)', padding: '0.4rem 0.65rem', borderRadius: 'var(--radius-sm)' }}>
            💡 Add <strong>${(100 - subtotal).toFixed(2)}</strong> more to unlock Free Standard Shipping!
          </p>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '1rem',
          borderTop: '2px solid var(--border)',
          fontSize: '1.15rem',
        }}
      >
        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Total:</span>
        <span style={{ fontWeight: '800', fontSize: '1.4rem', color: 'var(--primary)' }}>
          ${grandTotal.toFixed(2)}
        </span>
      </div>

      {showCheckoutBtn && (
        <Link
          to="/checkout"
          className="btn btn-primary btn-block"
          style={{ padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem' }}
        >
          Proceed to Checkout <ArrowRight size={18} />
        </Link>
      )}

      {/* Trust Callouts */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-light)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Truck size={15} color="var(--primary)" />
          <span>Carefully packed with eco-friendly materials</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={15} color="var(--primary)" />
          <span>Demo checkout — No real card charged</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryCard;
