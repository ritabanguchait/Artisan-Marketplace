import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const mainImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80';

  const categoryName = product.category?.name || 'Artisan Craft';

  return (
    <div
      className="card product-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
    >
      {/* Image Container with Link */}
      <Link
        to={`/products/${product._id}`}
        style={{
          position: 'relative',
          display: 'block',
          paddingTop: '88%',
          backgroundColor: '#F7F5F0',
          overflow: 'hidden',
        }}
      >
        <img
          src={mainImage}
          alt={product.name}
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
          className="product-card-img"
        />

        {/* In Stock Badge */}
        {product.stock > 0 ? (
          <span
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: 'rgba(232, 243, 238, 0.92)',
              color: 'var(--primary)',
              fontSize: '0.7rem',
              fontWeight: '700',
              padding: '0.2rem 0.55rem',
              borderRadius: 'var(--radius-full)',
              backdropFilter: 'blur(4px)',
            }}
          >
            In Stock
          </span>
        ) : (
          <span
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: 'rgba(254, 226, 226, 0.92)',
              color: '#991B1B',
              fontSize: '0.7rem',
              fontWeight: '700',
              padding: '0.2rem 0.55rem',
              borderRadius: 'var(--radius-full)',
              backdropFilter: 'blur(4px)',
            }}
          >
            Out of Stock
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlist}
          title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            backdropFilter: 'blur(4px)',
          }}
        >
          <Heart
            size={16}
            color={isWishlisted ? '#EF4444' : 'var(--text-body)'}
            fill={isWishlisted ? '#EF4444' : 'none'}
          />
        </button>
      </Link>

      {/* Product Information Body */}
      <div
        className="product-card-body"
        style={{
          padding: '1.15rem 1.15rem 1.25rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <div>
          {/* Category Tag */}
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: '600',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'block',
              marginBottom: '0.35rem',
            }}
          >
            {categoryName}
          </span>

          {/* Product Title */}
          <Link
            to={`/products/${product._id}`}
            style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-main)',
              lineHeight: '1.35',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              marginBottom: '0.65rem',
            }}
            className="product-title-link product-card-title"
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', color: '#F59E0B' }}>
              <Star size={14} fill="#F59E0B" />
            </div>
            <span style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-main)' }}>
              {product.rating?.toFixed(1) || '4.8'}
            </span>
            <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
              ({product.numReviews || 0})
            </span>
          </div>
        </div>

        {/* Bottom Price & Add to Cart Action */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.65rem',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <div>
            <span
              className="product-card-price"
              style={{
                fontSize: '1.2rem',
                fontWeight: '700',
                color: 'var(--text-main)',
              }}
            >
              ${Number(product.price).toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            title={product.stock <= 0 ? 'Out of stock' : 'Add to cart'}
            className="product-card-btn"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: justAdded ? '#10B981' : 'var(--primary)',
              color: '#FFFFFF',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: product.stock <= 0 ? 'not-allowed' : 'pointer',
              opacity: product.stock <= 0 ? 0.5 : 1,
              transition: 'background-color 0.2s, transform 0.15s',
              flexShrink: 0,
            }}
          >
            {justAdded ? <Check size={18} /> : <ShoppingBag size={18} />}
          </button>
        </div>
      </div>

      <style>{`
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-hover);
        }
        .product-card:hover .product-card-img {
          transform: scale(1.05);
        }
        .product-title-link:hover {
          color: var(--primary) !important;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
