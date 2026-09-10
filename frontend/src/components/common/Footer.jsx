import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Send, CheckCircle2 } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      style={{
        backgroundColor: '#162E26',
        color: '#E8F3EE',
        paddingTop: '4rem',
        paddingBottom: '2.5rem',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Column 1: Brand Story */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: '#E8F3EE',
                  color: '#162E26',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: '700', color: '#FFFFFF' }}>
                Artisan Marketplace
              </span>
            </div>
            <p style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              Discover authentic, handcrafted creations crafted with care by passionate independent makers and heritage artisans worldwide.
            </p>
            <p style={{ fontSize: '0.8rem', color: 'rgba(232, 243, 238, 0.5)' }}>
              Handcrafted • Unique • Sustainable
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: '1.25rem', fontSize: '1rem', letterSpacing: '0.03em' }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li>
                <Link to="/" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link to="/categories" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Craft Categories
                </Link>
              </li>
              <li>
                <Link to="/cart" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Categories */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: '1.25rem', fontSize: '1rem', letterSpacing: '0.03em' }}>
              Categories
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li>
                <Link to="/shop?category=home-living" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Home & Living
                </Link>
              </li>
              <li>
                <Link to="/shop?category=handmade-decor" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Handmade Decor
                </Link>
              </li>
              <li>
                <Link to="/shop?category=jewelry" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Artisan Jewelry
                </Link>
              </li>
              <li>
                <Link to="/shop?category=clothing" style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem' }}>
                  Handloom Clothing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: '1rem', fontSize: '1rem', letterSpacing: '0.03em' }}>
              Join Our Community
            </h4>
            <p style={{ color: 'rgba(232, 243, 238, 0.75)', fontSize: '0.88rem', marginBottom: '1rem', lineHeight: '1.5' }}>
              Subscribe to receive updates on newly listed artisan creations, featured maker stories, and seasonal collections.
            </p>
            {subscribed ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(209, 250, 229, 0.2)',
                  color: '#6EE7B7',
                  fontSize: '0.85rem',
                }}
              >
                <CheckCircle2 size={18} /> Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#FFFFFF',
                    fontSize: '0.85rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#E8F3EE',
                    color: '#162E26',
                    border: 'none',
                    padding: '0 1rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.825rem',
            color: 'rgba(232, 243, 238, 0.6)',
          }}
        >
          <p>© {new Date().getFullYear()} Artisan Marketplace. Designed for portfolios and demonstration.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Handcrafted with <Heart size={14} color="#F87171" fill="#F87171" /> for artisan makers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
