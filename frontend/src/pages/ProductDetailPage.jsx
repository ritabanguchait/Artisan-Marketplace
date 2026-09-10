import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Plus,
  Minus,
  Check,
  Send,
} from 'lucide-react';
import ProductGallery from '../components/product/ProductGallery.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import * as productService from '../services/productService.js';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // User interactive state
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('info'); // 'info' | 'shipping' | 'reviews'
  const [justAdded, setJustAdded] = useState(false);

  // Review submission state
  const [userRating, setUserRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewsList, setReviewsList] = useState([
    {
      id: 1,
      author: 'Eleanor Vance',
      rating: 5,
      date: 'May 12, 2025',
      content:
        'The craftsmanship is breathtaking. The subtle hand-turned ridges and natural glaze variation make it completely unique. Exceeded my expectations!',
    },
    {
      id: 2,
      author: 'Julian Reed',
      rating: 5,
      date: 'April 28, 2025',
      content:
        'Shipped carefully in plastic-free packaging. It sits on our entryway console table and everyone asks where we got it. True artisan quality.',
    },
    {
      id: 3,
      author: 'Clara Oswald',
      rating: 4,
      date: 'March 15, 2025',
      content:
        'Slightly heavier than anticipated, which actually speaks to the quality of the ceramic clay. Very pleased with this purchase.',
    },
  ]);

  // Fetch product data on mount or ID change
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        setQuantity(1);
        const data = await productService.getProductById(id);
        setProduct(data.product);
        setRelatedProducts(data.relatedProducts || []);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleQuantityDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleQuantityIncrease = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product || product.stock <= 0) return;
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const newReview = {
      id: Date.now(),
      author: 'You (Verified Buyer)',
      rating: userRating,
      date: 'Just now',
      content: reviewComment.trim(),
    };

    setReviewsList([newReview, ...reviewsList]);
    setReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 1rem' }}>
        <LoadingSpinner text="Loading handcrafted artisan details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: '#EF4444' }}>Product Unavailable</h2>
        <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
          {error || "The product you're looking for could not be found."}
        </p>
        <Link to="/shop" className="btn btn-primary">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const categoryName = product.category?.name || 'Artisan Craft';
  const categorySlug = product.category?.slug || '';

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      {/* 1. Breadcrumbs Header (Screen 3) */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <Link to="/" style={{ color: 'var(--text-muted)' }}>
          Home
        </Link>
        <ChevronRight size={14} />
        <Link to="/shop" style={{ color: 'var(--text-muted)' }}>
          Shop
        </Link>
        <ChevronRight size={14} />
        {categorySlug && (
          <>
            <Link to={`/shop?category=${categorySlug}`} style={{ color: 'var(--text-muted)' }}>
              {categoryName}
            </Link>
            <ChevronRight size={14} />
          </>
        )}
        <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
          {product.name}
        </span>
      </nav>

      {/* 2. Main Product Dual-Column Overview (Screen 3) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'start',
          marginBottom: '4.5rem',
        }}
      >
        {/* Left: Gallery Component */}
        <div>
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right: Product Details & CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Category Tag */}
          <Link
            to={`/shop?category=${categorySlug}`}
            style={{
              fontSize: '0.85rem',
              fontWeight: '600',
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Category: {categoryName}
          </Link>

          {/* Product Title */}
          <h1
            style={{
              fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)',
              fontFamily: 'var(--font-serif)',
              color: 'var(--text-main)',
              lineHeight: '1.2',
            }}
          >
            {product.name}
          </h1>

          {/* Star Rating & Review Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ display: 'flex', color: '#F59E0B' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.round(product.rating || 5) ? '#F59E0B' : '#E5E7EB'}
                  color={i < Math.round(product.rating || 5) ? '#F59E0B' : '#E5E7EB'}
                />
              ))}
            </div>
            <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>
              {product.rating?.toFixed(1) || '4.8'}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              ({product.numReviews || 124} reviews)
            </span>
          </div>

          {/* Price & Stock Status Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', margin: '0.5rem 0' }}>
            <span
              style={{
                fontSize: '2.1rem',
                fontWeight: '700',
                color: 'var(--text-main)',
              }}
            >
              ${Number(product.price).toFixed(2)}
            </span>

            {product.stock > 0 ? (
              <span className="badge badge-instock" style={{ fontSize: '0.825rem', padding: '0.35rem 0.85rem' }}>
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="badge badge-cancelled" style={{ fontSize: '0.825rem', padding: '0.35rem 0.85rem' }}>
                Out of Stock
              </span>
            )}
          </div>

          {/* Product Narrative Description */}
          <p style={{ color: 'var(--text-body)', fontSize: '0.975rem', lineHeight: '1.7' }}>
            {product.description}
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '0.5rem 0' }} />

          {/* Quantity Selector & Action CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-main)' }}>
                Quantity:
              </span>

              {/* Quantity Counter [-] 1 [+] */}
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
                  onClick={handleQuantityDecrease}
                  disabled={quantity <= 1 || product.stock <= 0}
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: quantity <= 1 ? 'not-allowed' : 'pointer',
                    color: 'var(--text-main)',
                  }}
                >
                  <Minus size={15} />
                </button>

                <span
                  style={{
                    width: '40px',
                    textAlign: 'center',
                    fontSize: '0.95rem',
                    fontWeight: '700',
                    color: 'var(--text-main)',
                  }}
                >
                  {quantity}
                </span>

                <button
                  onClick={handleQuantityIncrease}
                  disabled={quantity >= product.stock || product.stock <= 0}
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: quantity >= product.stock ? 'not-allowed' : 'pointer',
                    color: 'var(--text-main)',
                  }}
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Action Buttons: Add to Cart & Buy Now */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn btn-primary"
                style={{
                  flex: '1 1 200px',
                  padding: '0.85rem 1.5rem',
                  backgroundColor: justAdded ? '#10B981' : 'var(--primary)',
                  borderColor: justAdded ? '#10B981' : 'var(--primary)',
                }}
              >
                {justAdded ? (
                  <>
                    <Check size={18} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="btn btn-outline"
                style={{
                  flex: '1 1 160px',
                  padding: '0.85rem 1.5rem',
                }}
              >
                <Zap size={18} /> Buy Now
              </button>
            </div>
          </div>

          {/* 3 Trust / Value Prop Perks (Screen 3) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '1rem',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.15rem',
              marginTop: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Truck size={20} color="var(--primary)" />
              <span style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-main)' }}>
                Free Shipping <br />
                <small style={{ fontWeight: '400', color: 'var(--text-muted)' }}>Over $100</small>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <ShieldCheck size={20} color="var(--primary)" />
              <span style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-main)' }}>
                Secure Payment <br />
                <small style={{ fontWeight: '400', color: 'var(--text-muted)' }}>Demo flow</small>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <RotateCcw size={20} color="var(--primary)" />
              <span style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-main)' }}>
                Easy Returns <br />
                <small style={{ fontWeight: '400', color: 'var(--text-muted)' }}>30-day window</small>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Lower Tabbed Specification Section (Screen 3) */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          marginBottom: '5rem',
        }}
      >
        {/* Tabs Bar */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--border)',
            backgroundColor: 'var(--surface-alt)',
          }}
        >
          <button
            onClick={() => setActiveTab('info')}
            style={{
              padding: '1rem 1.75rem',
              background: activeTab === 'info' ? 'var(--surface)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'info' ? '2px solid var(--primary)' : '2px solid transparent',
              fontWeight: '700',
              fontSize: '0.925rem',
              color: activeTab === 'info' ? 'var(--primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
          >
            Product Information
          </button>

          <button
            onClick={() => setActiveTab('shipping')}
            style={{
              padding: '1rem 1.75rem',
              background: activeTab === 'shipping' ? 'var(--surface)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'shipping' ? '2px solid var(--primary)' : '2px solid transparent',
              fontWeight: '700',
              fontSize: '0.925rem',
              color: activeTab === 'shipping' ? 'var(--primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
          >
            Shipping & Returns
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            style={{
              padding: '1rem 1.75rem',
              background: activeTab === 'reviews' ? 'var(--surface)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'reviews' ? '2px solid var(--primary)' : '2px solid transparent',
              fontWeight: '700',
              fontSize: '0.925rem',
              color: activeTab === 'reviews' ? 'var(--primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
          >
            Reviews ({reviewsList.length})
          </button>
        </div>

        {/* Tab 1: Product Information Content (Screen 3) */}
        {activeTab === 'info' && (
          <div style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Specifications</h3>
            <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Material:</span>
                <span style={{ color: 'var(--text-main)' }}>{product.specifications?.material || 'Handcrafted ceramic stoneware'}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Dimensions:</span>
                <span style={{ color: 'var(--text-main)' }}>{product.specifications?.dimensions || '20cm (H) x 15cm (W)'}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Care Instructions:</span>
                <span style={{ color: 'var(--text-main)' }}>{product.specifications?.care || 'Wipe with a soft cloth, hand rinse only'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Shipping & Returns Content */}
        {activeTab === 'shipping' && (
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '700px' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Handmade Delivery & Policy</h3>
            <p style={{ color: 'var(--text-body)', lineHeight: '1.6' }}>
              Every item is packed using 100% recyclable, plastic-free paper cushioning to ensure safe transit from the artisan's workshop to your door.
            </p>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-body)' }}>
              <li>Dispatched within 1–2 business days with end-to-end parcel tracking.</li>
              <li>Complimentary standard shipping on all orders over $100.00.</li>
              <li>Hassle-free 30-day returns on unused items in original condition.</li>
            </ul>
          </div>
        )}

        {/* Tab 3: Customer Reviews Content */}
        {activeTab === 'reviews' && (
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Reviews List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {reviewsList.map((rev) => (
                <div
                  key={rev.id}
                  style={{
                    paddingBottom: '1.5rem',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{rev.author}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                  </div>
                  <div style={{ display: 'flex', color: '#F59E0B' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < rev.rating ? '#F59E0B' : '#E5E7EB'}
                        color={i < rev.rating ? '#F59E0B' : '#E5E7EB'}
                      />
                    ))}
                  </div>
                  <p style={{ color: 'var(--text-body)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                    {rev.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Write a Review Box */}
            <div
              style={{
                backgroundColor: 'var(--bg-warm)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
              }}
            >
              <h4 style={{ marginBottom: '0.75rem', fontSize: '1.05rem' }}>Leave a Customer Review</h4>
              {reviewSuccess ? (
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--status-delivered-bg)',
                    color: 'var(--status-delivered-text)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <Check size={18} /> Thank you! Your review has been published.
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Your Rating:</span>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setUserRating(s)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: s <= userRating ? '#F59E0B' : '#CBD5E1',
                          }}
                        >
                          <Star size={18} fill={s <= userRating ? '#F59E0B' : 'none'} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows="3"
                    placeholder="Share your thoughts on the craft quality, packaging, and materials..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      fontFamily: 'inherit',
                      fontSize: '0.875rem',
                      outline: 'none',
                    }}
                  />

                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <Send size={15} /> Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 4. Related Products Section (Screen 3) */}
      {relatedProducts.length > 0 && (
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.85rem', marginBottom: '1.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Related Products
          </h2>
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}

      {/* Mobile Sticky Bottom Purchase Bar (Screen 12 Benchmark) */}
      <div className="mobile-sticky-cta show-on-mobile">
        <div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', fontWeight: '500' }}>
            Total Price
          </span>
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)' }}>
            ${(Number(product.price) * quantity).toFixed(2)}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="btn btn-primary"
            style={{
              padding: '0.65rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              backgroundColor: justAdded ? '#10B981' : 'var(--primary)',
              borderColor: justAdded ? '#10B981' : 'var(--primary)',
            }}
          >
            {justAdded ? (
              <>
                <Check size={16} /> Added!
              </>
            ) : (
              <>
                <ShoppingBag size={16} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-sticky-cta {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(12px);
            border-top: 1px solid var(--border);
            padding: 0.75rem 1.25rem;
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            z-index: 120;
            box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetailPage;
