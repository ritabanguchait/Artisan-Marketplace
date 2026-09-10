import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake, Leaf, Star, CheckCircle2 } from 'lucide-react';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import * as productService from '../services/productService.js';
import * as categoryService from '../services/categoryService.js';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [products, cats] = await Promise.all([
          productService.getFeaturedProducts(),
          categoryService.getCategories(),
        ]);
        setFeaturedProducts(products.slice(0, 4));
        setCategories(cats);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
      {/* =========================================================================
          1. Hero Section (Matching Screen 1)
          ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--bg-warm)',
          paddingTop: '3.5rem',
          paddingBottom: '4.5rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          className="container hero-container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            alignItems: 'center',
            gap: '3.5rem',
          }}
        >
          {/* Left Hero Content */}
          <div style={{ maxWidth: '580px' }}>
            {/* Tagline Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                padding: '0.35rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: '700',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              <Sparkles size={14} />
              <span>Handcrafted • Unique • Sustainable</span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.3rem, 5vw, 3.4rem)',
                fontFamily: 'var(--font-serif)',
                fontWeight: '700',
                lineHeight: '1.15',
                color: 'var(--text-main)',
                marginBottom: '1.25rem',
                letterSpacing: '-0.02em',
              }}
            >
              Discover Unique <br />
              <span style={{ color: 'var(--primary)' }}>Artisan Creations</span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-body)',
                lineHeight: '1.65',
                marginBottom: '2.25rem',
              }}
            >
              Support local artisans and find one-of-a-kind handmade products for your home, style, and everyday life.
            </p>

            {/* Hero CTAs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to="/shop"
                className="btn btn-primary"
                style={{ padding: '0.85rem 2rem', fontSize: '1rem', borderRadius: 'var(--radius-full)' }}
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                to="/categories"
                className="btn btn-outline"
                style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', borderRadius: 'var(--radius-full)' }}
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Hero Lifestyle Image */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px -10px rgba(30, 62, 51, 0.15)',
                border: '8px solid var(--surface)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85"
                alt="Artisan ceramics and eucalyptus decor"
                style={{ width: '100%', height: '420px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. Featured Products Section (Matching Screen 1)
          ========================================================================= */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2rem',
            borderBottom: '1px solid var(--border)',
            paddingBottom: '1rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.85rem', marginBottom: '0.35rem' }}>
              Featured Products
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
              Handpicked creations from our most acclaimed artisan workshops.
            </p>
          </div>
          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--primary)',
              fontWeight: '700',
              fontSize: '0.925rem',
            }}
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching curated featured products..." />
        ) : (
          <ProductGrid products={featuredProducts} columns={4} />
        )}
      </section>

      {/* =========================================================================
          3. Popular Categories (Circular Pills Matching Screen 1)
          ========================================================================= */}
      <section className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>
            Popular Categories
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Explore authentic crafts organized by traditional disciplines.
          </p>
        </div>

        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '2.5rem',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
          }}
        >
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/shop?category=${cat.slug}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
                transition: 'transform 0.2s',
              }}
              className="category-pill-item"
            >
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  border: '3px solid var(--surface)',
                  backgroundColor: 'var(--surface-alt)',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                }}
                className="category-avatar-circle"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span
                style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--text-main)',
                  textAlign: 'center',
                }}
              >
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        <style>{`
          .category-pill-item:hover .category-avatar-circle {
            transform: scale(1.08);
            box-shadow: 0 8px 20px rgba(30, 62, 51, 0.2);
            border-color: var(--primary);
          }
          .category-pill-item:hover span {
            color: var(--primary) !important;
          }
        `}</style>
      </section>

      {/* =========================================================================
          4. Why Choose Artisan Marketplace
          ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '4.5rem 0',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>
              Why Choose Artisan Marketplace
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              We bring ethical transparency, cultural heritage, and handmade perfection to your doorstep.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '2rem',
            }}
          >
            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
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
                  margin: '0 auto 1.25rem auto',
                }}
              >
                <HeartHandshake size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Direct from Makers</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: '1.6' }}>
                Cut out middle-tier markups. Your purchase directly compensates independent craftspeople and small studios.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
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
                  margin: '0 auto 1.25rem auto',
                }}
              >
                <Sparkles size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>100% Authentic Handcrafted</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: '1.6' }}>
                Every single product is shaped, thrown, or stitched by skilled hands, carrying the distinct marks of authentic craft.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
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
                  margin: '0 auto 1.25rem auto',
                }}
              >
                <Leaf size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Sustainable & Ethical</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: '1.6' }}>
                We prioritize eco-friendly raw materials, chemical-free dyes, and plastic-free packaging to protect our planet.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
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
                  margin: '0 auto 1.25rem auto',
                }}
              >
                <ShieldCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Secure & Reliable</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: '1.6' }}>
                Enjoy smooth order tracking, dedicated customer care, and safe payment processing for complete peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. Customer Reviews / Social Proof
          ========================================================================= */}
      <section className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>
            Loved by Conscious Shoppers
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Read real stories from our growing community of artisan craft collectors.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', color: '#F59E0B', marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F59E0B" />
                ))}
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-body)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                "The Handcrafted Ceramic Vase arrived safely packed in biodegradable materials. The texture and subtle glaze variations make it the standout piece on our dining table!"
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                E
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>Emma Watson</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <CheckCircle2 size={12} /> Verified Buyer
                </span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', color: '#F59E0B', marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F59E0B" />
                ))}
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-body)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                "The silver pendant necklace has amazing craftsmanship. You can instantly tell it wasn't stamped out in a mass factory. Beautiful weight and delicate detailing."
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                M
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>Marcus Davies</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <CheckCircle2 size={12} /> Verified Buyer
                </span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', color: '#F59E0B', marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F59E0B" />
                ))}
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-body)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                "Knowing that my purchase supports real artisans directly gives every piece a story. The handloom cotton shirt is breathable and incredibly soft."
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                S
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>Sophia Lin</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <CheckCircle2 size={12} /> Verified Buyer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
