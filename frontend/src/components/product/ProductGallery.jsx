import React, { useState } from 'react';

const ProductGallery = ({ images = [], productName = 'Product' }) => {
  const fallbackImage =
    'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80';

  const validImages =
    images && images.length > 0 ? images : [fallbackImage];

  const [activeImage, setActiveImage] = useState(validImages[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
      {/* Main Large Image Preview */}
      <div
        style={{
          width: '100%',
          paddingTop: '85%',
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          backgroundColor: '#F7F5F0',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <img
          src={activeImage}
          alt={productName}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.25s ease-in-out',
          }}
        />
      </div>

      {/* Thumbnails Row (if multiple images or previews) */}
      {validImages.length > 1 && (
        <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {validImages.map((img, idx) => {
            const isSelected = activeImage === img;
            return (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                style={{
                  width: '74px',
                  height: '74px',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  border: isSelected ? '2px solid var(--primary)' : '2px solid transparent',
                  padding: 0,
                  background: 'none',
                  cursor: 'pointer',
                  opacity: isSelected ? 1 : 0.65,
                  transition: 'opacity 0.2s, border-color 0.2s',
                  flexShrink: 0,
                }}
              >
                <img
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
