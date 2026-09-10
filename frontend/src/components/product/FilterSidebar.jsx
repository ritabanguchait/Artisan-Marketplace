import React from 'react';
import { Star, RotateCcw, Filter } from 'lucide-react';

const FilterSidebar = ({
  categories = [],
  selectedCategory = 'all',
  onSelectCategory,
  priceRange = { min: 0, max: 200 },
  onChangePriceRange,
  selectedRating = 0,
  onSelectRating,
  onResetFilters,
}) => {
  const pricePresets = [
    { label: 'All Prices', min: 0, max: 1000 },
    { label: '$0 – $50', min: 0, max: 50 },
    { label: '$50 – $100', min: 50, max: 100 },
    { label: '$100 – $200', min: 100, max: 200 },
    { label: '$200+', min: 200, max: 1000 },
  ];

  const ratingOptions = [4, 3, 2, 1];

  return (
    <aside
      style={{
        backgroundColor: 'var(--surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      {/* Header with Reset */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-light)',
          paddingBottom: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={18} color="var(--primary)" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700' }}>Filters</h3>
        </div>
        <button
          onClick={onResetFilters}
          title="Reset all filters"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* 1. Category Section */}
      <div>
        <h4
          style={{
            fontSize: '0.875rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.85rem',
            color: 'var(--text-main)',
          }}
        >
          Categories
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.9rem',
              color: selectedCategory === 'all' ? 'var(--primary)' : 'var(--text-body)',
              fontWeight: selectedCategory === 'all' ? '700' : '500',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="category_filter"
              checked={selectedCategory === 'all'}
              onChange={() => onSelectCategory('all')}
              style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
            All Categories
          </label>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug || selectedCategory === cat._id;
            return (
              <label
                key={cat._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  fontSize: '0.9rem',
                  color: isSelected ? 'var(--primary)' : 'var(--text-body)',
                  fontWeight: isSelected ? '700' : '500',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <input
                    type="radio"
                    name="category_filter"
                    checked={isSelected}
                    onChange={() => onSelectCategory(cat.slug)}
                    style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />
                  <span>{cat.name}</span>
                </div>
                {cat.productCount !== undefined && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ({cat.productCount})
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Price Range Section */}
      <div>
        <h4
          style={{
            fontSize: '0.875rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.85rem',
            color: 'var(--text-main)',
          }}
        >
          Price Range
        </h4>

        {/* Preset Radios */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {pricePresets.map((preset, idx) => {
            const isCurrent =
              priceRange.min === preset.min && priceRange.max === preset.max;
            return (
              <label
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontSize: '0.875rem',
                  color: isCurrent ? 'var(--primary)' : 'var(--text-body)',
                  fontWeight: isCurrent ? '700' : '500',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="price_preset"
                  checked={isCurrent}
                  onChange={() => onChangePriceRange(preset.min, preset.max)}
                  style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                />
                {preset.label}
              </label>
            );
          })}
        </div>

        {/* Range Slider for custom upper bound */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: '0.4rem',
            }}
          >
            <span>Max Price:</span>
            <span style={{ fontWeight: '700', color: 'var(--primary)' }}>
              ${priceRange.max === 1000 ? 'Any' : priceRange.max}
            </span>
          </div>
          <input
            type="range"
            min="20"
            max="150"
            step="5"
            value={priceRange.max > 150 ? 150 : priceRange.max}
            onChange={(e) => onChangePriceRange(priceRange.min, Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
          />
        </div>
      </div>

      {/* 3. Rating Section */}
      <div>
        <h4
          style={{
            fontSize: '0.875rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.85rem',
            color: 'var(--text-main)',
          }}
        >
          Rating
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {ratingOptions.map((rating) => {
            const isSelected = selectedRating === rating;
            return (
              <label
                key={rating}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontSize: '0.875rem',
                  color: isSelected ? 'var(--primary)' : 'var(--text-body)',
                  fontWeight: isSelected ? '700' : '500',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="rating_filter"
                  checked={isSelected}
                  onChange={() => onSelectRating(isSelected ? 0 : rating)}
                  style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <div style={{ display: 'flex', color: '#F59E0B' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        fill={i < rating ? '#F59E0B' : '#E5E7EB'}
                        color={i < rating ? '#F59E0B' : '#E5E7EB'}
                      />
                    ))}
                  </div>
                  <span>& above</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
