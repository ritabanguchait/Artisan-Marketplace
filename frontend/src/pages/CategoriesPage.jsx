import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import * as categoryService from '../services/categoryService.js';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const cats = await categoryService.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Failed to load categories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      {/* Header (Screen 4) */}
      <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem auto' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            padding: '0.3rem 0.8rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1rem',
          }}
        >
          <Sparkles size={13} />
          <span>Curated Collections</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Shop by Category</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.6' }}>
          Explore our wide range of handcrafted and unique products made with devotion by independent craftspeople.
        </p>
      </div>

      {/* Categories Grid (Screen 4) */}
      {loading ? (
        <LoadingSpinner text="Loading craft categories..." />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '2rem',
          }}
        >
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/shop?category=${cat.slug}`}
              className="card category-display-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                textDecoration: 'none',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
            >
              {/* Category Image */}
              <div
                style={{
                  position: 'relative',
                  paddingTop: '80%',
                  overflow: 'hidden',
                  backgroundColor: '#F5F3EF',
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                  className="cat-card-img"
                />
              </div>

              {/* Category Info */}
              <div
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid var(--border-light)',
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: '700',
                      color: 'var(--text-main)',
                      marginBottom: '0.2rem',
                    }}
                    className="cat-title"
                  >
                    {cat.name}
                  </h3>
                  <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    {cat.productCount !== undefined ? `${cat.productCount} products` : 'Explore items'}
                  </span>
                </div>

                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s',
                  }}
                  className="cat-arrow"
                >
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .category-display-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        .category-display-card:hover .cat-card-img {
          transform: scale(1.06);
        }
        .category-display-card:hover .cat-title {
          color: var(--primary);
        }
        .category-display-card:hover .cat-arrow {
          transform: translateX(3px);
          background-color: var(--primary);
          color: #FFFFFF;
        }
      `}</style>
    </div>
  );
};

export default CategoriesPage;
