import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import FilterSidebar from '../components/product/FilterSidebar.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import * as productService from '../services/productService.js';
import * as categoryService from '../services/categoryService.js';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query state
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || 'newest';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);
  const minPriceParam = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : 0;
  const maxPriceParam = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : 1000;
  const ratingParam = searchParams.get('rating') ? Number(searchParams.get('rating')) : 0;

  // Local state
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParam);

  // Sync search input when URL changes
  useEffect(() => {
    setSearchInput(searchParam);
  }, [searchParam]);

  // Load categories once
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await categoryService.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products whenever search params change
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = {
          page: pageParam,
          limit: 9,
          sort: sortParam,
        };

        if (categoryParam !== 'all') params.category = categoryParam;
        if (searchParam.trim()) params.search = searchParam.trim();
        if (minPriceParam > 0) params.minPrice = minPriceParam;
        if (maxPriceParam < 1000) params.maxPrice = maxPriceParam;
        if (ratingParam > 0) params.rating = ratingParam;

        const data = await productService.getProducts(params);
        setProducts(data.products || []);
        setTotalProducts(data.totalProducts || 0);
        setTotalPages(data.totalPages || 1);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryParam, searchParam, sortParam, pageParam, minPriceParam, maxPriceParam, ratingParam]);

  // Handlers to update URL search params
  const updateQuery = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '' || value === 'all' || value === 0) {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });
    // Reset to page 1 on filter changes (unless page itself is changing)
    if (!updates.page) {
      newParams.delete('page');
    }
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateQuery({ search: searchInput.trim() });
  };

  const handleResetFilters = () => {
    setSearchParams({});
    setSearchInput('');
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      {/* Page Title & Breadcrumb Header (Screen 2) */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.4rem' }}>Shop</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Browse our collection of handmade and unique products
        </p>
      </div>

      {/* Top Search Bar & Sort Controls (Screen 2) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          backgroundColor: 'var(--surface)',
          padding: '1rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)',
          marginBottom: '2rem',
        }}
      >
        {/* Search Input Bar */}
        <form
          onSubmit={handleSearchSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            flex: '1 1 320px',
            maxWidth: '520px',
            backgroundColor: 'var(--bg-warm)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)',
            padding: '0.45rem 1rem',
          }}
        >
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search products by name or craft..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: '0.9rem',
              width: '100%',
              color: 'var(--text-main)',
            }}
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                updateQuery({ search: '' });
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '0.8rem',
              }}
            >
              Clear
            </button>
          )}
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }}>
          {/* Mobile Filter Drawer Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="mobile-filter-trigger"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.55rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.85rem',
            }}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          {/* Sort By Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              Sort by:
            </span>
            <select
              value={sortParam}
              onChange={(e) => updateQuery({ sort: e.target.value })}
              style={{
                padding: '0.5rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-main)',
                fontSize: '0.875rem',
                fontWeight: '500',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Catalog Layout (Sidebar + Product Grid) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '270px 1fr',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="shop-layout"
      >
        {/* Left Sidebar Filters */}
        <div className={`filter-sidebar-wrapper ${mobileFilterOpen ? 'open' : ''}`}>
          <FilterSidebar
            categories={categories}
            selectedCategory={categoryParam}
            onSelectCategory={(slug) => updateQuery({ category: slug })}
            priceRange={{ min: minPriceParam, max: maxPriceParam }}
            onChangePriceRange={(min, max) => updateQuery({ minPrice: min, maxPrice: max })}
            selectedRating={ratingParam}
            onSelectRating={(rating) => updateQuery({ rating })}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Right Product Grid & Pagination */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Active Filter Indicators & Total Count */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              Showing <strong style={{ color: 'var(--text-main)' }}>{products.length}</strong> of{' '}
              <strong style={{ color: 'var(--text-main)' }}>{totalProducts}</strong> products
            </span>

            {(categoryParam !== 'all' || searchParam || minPriceParam > 0 || maxPriceParam < 1000 || ratingParam > 0) && (
              <button
                onClick={handleResetFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.825rem',
                }}
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Catalog Grid */}
          {loading ? (
            <LoadingSpinner text="Loading catalog..." />
          ) : (
            <ProductGrid products={products} columns={3} />
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border)',
              }}
            >
              <button
                onClick={() => updateQuery({ page: pageParam - 1 })}
                disabled={pageParam <= 1}
                className="btn btn-outline btn-sm"
                style={{ opacity: pageParam <= 1 ? 0.4 : 1, cursor: pageParam <= 1 ? 'not-allowed' : 'pointer' }}
              >
                <ChevronLeft size={16} /> Prev
              </button>

              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                const isCurrent = pageNum === pageParam;
                return (
                  <button
                    key={pageNum}
                    onClick={() => updateQuery({ page: pageNum })}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-sm)',
                      border: isCurrent ? '1px solid var(--primary)' : '1px solid var(--border)',
                      backgroundColor: isCurrent ? 'var(--primary)' : 'var(--surface)',
                      color: isCurrent ? '#FFFFFF' : 'var(--text-main)',
                      fontWeight: '600',
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => updateQuery({ page: pageParam + 1 })}
                disabled={pageParam >= totalPages}
                className="btn btn-outline btn-sm"
                style={{ opacity: pageParam >= totalPages ? 0.4 : 1, cursor: pageParam >= totalPages ? 'not-allowed' : 'pointer' }}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .shop-layout {
            grid-template-columns: 1fr !important;
          }
          .mobile-filter-trigger {
            display: flex !important;
          }
          .filter-sidebar-wrapper {
            display: none;
          }
          .filter-sidebar-wrapper.open {
            display: block !important;
            margin-bottom: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ShopPage;
