import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import OrderSummaryCard from '../components/cart/OrderSummaryCard.jsx';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, itemCount } = useCart();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
          }}
        >
          <ShoppingBag size={40} />
        </div>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Your Shopping Bag is Empty</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 2rem auto' }}>
          Looks like you haven't discovered your next favorite handcrafted piece yet. Browse our artisan workshops to get started.
        </p>
        <Link to="/shop" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
          Explore Artisan Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Header (Screen 6) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--border)',
          paddingBottom: '1rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.25rem' }}>Shopping Cart</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>

        <button
          onClick={clearCart}
          style={{
            background: 'none',
            border: 'none',
            color: '#EF4444',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          <Trash2 size={16} /> Clear Cart
        </button>
      </div>

      {/* Split Layout: Item Table (Left) + Order Summary (Right) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="cart-layout"
      >
        {/* Left: Cart Items (Desktop Table & Mobile Cards) */}
        <div>
          {/* Desktop Table View */}
          <div className="desktop-table-view table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th style={{ textAlign: 'center' }}>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.product}>
                    {/* Product Column */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link
                          to={`/products/${item.product}`}
                          style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: 'var(--radius-sm)',
                            overflow: 'hidden',
                            backgroundColor: '#F5F3EF',
                            flexShrink: 0,
                            display: 'block',
                          }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </Link>
                        <div>
                          <Link
                            to={`/products/${item.product}`}
                            style={{
                              fontWeight: '600',
                              color: 'var(--text-main)',
                              fontSize: '0.95rem',
                              display: 'block',
                              marginBottom: '0.2rem',
                            }}
                          >
                            {item.name}
                          </Link>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Price Column */}
                    <td style={{ fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap' }}>
                      ${Number(item.price).toFixed(2)}
                    </td>

                    {/* Quantity Column */}
                    <td>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                        }}
                      >
                        <button
                          onClick={() => updateQuantity(item.product, item.quantity - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-body)',
                          }}
                        >
                          <Minus size={13} />
                        </button>

                        <span
                          style={{
                            width: '34px',
                            textAlign: 'center',
                            fontSize: '0.875rem',
                            fontWeight: '700',
                            color: 'var(--text-main)',
                          }}
                        >
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(item.product, item.quantity + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-body)',
                          }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </td>

                    {/* Total Column */}
                    <td style={{ fontWeight: '700', color: 'var(--primary)', whiteSpace: 'nowrap' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>

                    {/* Remove Column */}
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => removeFromCart(item.product)}
                        title="Remove item"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          padding: '0.4rem',
                          borderRadius: 'var(--radius-sm)',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#EF4444')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View (Screen 12 Benchmark) */}
          <div className="mobile-cards-view">
            {cartItems.map((item) => (
              <div
                key={item.product}
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  display: 'flex',
                  gap: '0.85rem',
                  position: 'relative',
                }}
              >
                <Link
                  to={`/products/${item.product}`}
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    backgroundColor: '#F5F3EF',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Link>

                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ paddingRight: '1.5rem' }}>
                    <Link
                      to={`/products/${item.product}`}
                      style={{
                        fontWeight: '600',
                        color: 'var(--text-main)',
                        fontSize: '0.9rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        lineHeight: '1.3',
                        marginBottom: '0.2rem',
                      }}
                    >
                      {item.name}
                    </Link>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      ${Number(item.price).toFixed(2)} each
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--bg-warm)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      <button
                        onClick={() => updateQuantity(item.product, item.quantity - 1)}
                        style={{ width: '28px', height: '28px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ width: '28px', textAlign: 'center', fontSize: '0.8rem', fontWeight: '700' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product, item.quantity + 1)}
                        style={{ width: '28px', height: '28px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product)}
                  title="Remove item"
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.25rem',
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Continue Shopping Link */}
          <div style={{ marginTop: '1.5rem' }}>
            <Link
              to="/shop"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--primary)',
                fontWeight: '600',
                fontSize: '0.9rem',
              }}
            >
              <ArrowLeft size={16} /> Continue Browsing Catalog
            </Link>
          </div>
        </div>

        {/* Right: Order Summary Card (Screen 6) */}
        <div>
          <OrderSummaryCard showCheckoutBtn={true} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CartPage;
