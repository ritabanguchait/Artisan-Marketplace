import React from 'react';
import ProductCard from './ProductCard.jsx';
import { PackageOpen } from 'lucide-react';

const ProductGrid = ({ products = [], columns = 3 }) => {
  if (!products || products.length === 0) {
    return (
      <div
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)',
          width: '100%',
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem auto',
          }}
        >
          <PackageOpen size={30} />
        </div>
        <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>
          No Products Found
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto' }}>
          We couldn't find any artisan items matching your current criteria. Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div
      className="product-grid-container"
      style={{
        gridTemplateColumns: columns === 4 ? 'repeat(auto-fill, minmax(240px, 1fr))' : undefined,
      }}
    >
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
