import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Check, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/dashboard/AdminSidebar.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import * as productService from '../../services/productService.js';
import * as categoryService from '../../services/categoryService.js';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [material, setMaterial] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [care, setCare] = useState('');
  const [featured, setFeatured] = useState(false);

  // Status feedback
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodData, catData] = await Promise.all([
        productService.getProducts({ limit: 100 }),
        categoryService.getCategories(),
      ]);
      setProducts(prodData.products || []);
      setCategories(catData || []);
    } catch (err) {
      console.error('Failed to load products or categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setCategory(categories[0]?._id || '');
    setPrice('');
    setStock('');
    setImage('https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80');
    setMaterial('');
    setDimensions('');
    setCare('');
    setFeatured(false);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p) => {
    setEditingProduct(p);
    setName(p.name);
    setDescription(p.description);
    setCategory(p.category?._id || p.category);
    setPrice(p.price);
    setStock(p.stock);
    setImage(p.images?.[0] || '');
    setMaterial(p.specifications?.material || '');
    setDimensions(p.specifications?.dimensions || '');
    setCare(p.specifications?.care || '');
    setFeatured(Boolean(p.featured));
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !description.trim() || !category || price === '' || stock === '') {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: name.trim(),
        description: description.trim(),
        category,
        price: Number(price),
        stock: Number(stock),
        images: [image.trim() || 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80'],
        specifications: { material, dimensions, care },
        featured,
      };

      if (editingProduct) {
        await productService.updateProduct(editingProduct._id, payload);
        setSuccessMsg('Product updated successfully!');
      } else {
        await productService.createProduct(payload);
        setSuccessMsg('Product created successfully!');
      }

      setIsModalOpen(false);
      loadData();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save product.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id, prodName) => {
    if (window.confirm(`Are you sure you want to delete "${prodName}"?`)) {
      try {
        await productService.deleteProduct(id);
        setSuccessMsg(`"${prodName}" deleted.`);
        loadData();
        setTimeout(() => setSuccessMsg(''), 3500);
      } catch (err) {
        alert(err.message || 'Failed to delete product.');
      }
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="dashboard-layout"
      >
        <AdminSidebar />

        {/* Right Content Panel (Screen 11) */}
        <div
          className="card"
          style={{
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
          }}
        >
          {/* Header with "+ Add Product" Button (Screen 11) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.75rem',
              borderBottom: '1px solid var(--border)',
              paddingBottom: '1rem',
            }}
          >
            <div>
              <h1 style={{ fontSize: '1.85rem', marginBottom: '0.25rem' }}>Products</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Manage store inventory, artisan catalog items, and stock quantities.
              </p>
            </div>

            <button onClick={handleOpenAddModal} className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
              <Plus size={16} /> Add Product
            </button>
          </div>

          {successMsg && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--status-delivered-bg)',
                color: 'var(--status-delivered-text)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.25rem',
                fontSize: '0.875rem',
              }}
            >
              <Check size={16} /> <span>{successMsg}</span>
            </div>
          )}

          {/* Product Data Table (Screen 11) */}
          {loading ? (
            <LoadingSpinner text="Loading inventory records..." />
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                      <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                    </th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th style={{ textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                      </td>
                      <td>
                        <img
                          src={p.images?.[0] || 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61'}
                          alt={p.name}
                          style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                        />
                      </td>
                      <td>
                        <span style={{ fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>
                          {p.name}
                        </span>
                        {p.featured && (
                          <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: '700' }}>
                            ★ Featured
                          </span>
                        )}
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {p.category?.name || 'Artisan'}
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                        ${Number(p.price).toFixed(2)}
                      </td>
                      <td>
                        <span
                          style={{
                            fontWeight: '700',
                            color: p.stock <= 5 ? '#EF4444' : 'var(--text-main)',
                          }}
                        >
                          {p.stock}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.3rem 0.65rem' }}
                            title="Edit Product"
                          >
                            <Edit2 size={13} /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p._id, p.name)}
                            className="btn btn-danger btn-sm"
                            style={{ padding: '0.3rem 0.65rem', backgroundColor: '#FEE2E2', color: '#991B1B', border: 'none' }}
                            title="Delete Product"
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              <h2 style={{ fontSize: '1.35rem' }}>
                {editingProduct ? 'Edit Artisan Product' : 'Add New Artisan Product'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={20} />
              </button>
            </div>

            {errorMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--status-cancelled-bg)', color: 'var(--status-cancelled-text)', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem' }}>
                <AlertCircle size={16} /> <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Handcrafted Ceramic Vase"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="form-control"
                    required
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    placeholder="45.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    placeholder="12"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Image URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Description *</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Describe the artisan technique, materials, and origin..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-control"
                />
              </div>

              {/* Specifications */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase' }}>
                  Specifications
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Material (e.g. Ceramic)"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="form-control"
                  />
                  <input
                    type="text"
                    placeholder="Dimensions (e.g. 20x15cm)"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="form-control"
                  />
                  <input
                    type="text"
                    placeholder="Care (e.g. Hand rinse)"
                    value={care}
                    onChange={(e) => setCare(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Featured Checkbox */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer', marginTop: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  style={{ accentColor: 'var(--primary)' }}
                />
                Feature this product on Homepage
              </label>

              {/* Modal Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary btn-sm">
                  {submitting ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .dashboard-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminProductsPage;
