import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Check, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/dashboard/AdminSidebar.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import * as categoryService from '../../services/categoryService.js';

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  // Status feedback
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleOpenAddModal = () => {
    setEditingCategory(null);
    setName('');
    setDescription('');
    setImage('https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=800&q=80');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (cat) => {
    setEditingCategory(cat);
    setName(cat.name);
    setDescription(cat.description || '');
    setImage(cat.image);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !image.trim()) {
      setErrorMsg('Category name and image URL are required.');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: name.trim(),
        description: description.trim(),
        image: image.trim(),
      };

      if (editingCategory) {
        await categoryService.updateCategory(editingCategory._id, payload);
        setSuccessMsg('Category updated successfully!');
      } else {
        await categoryService.createCategory(payload);
        setSuccessMsg('Category created successfully!');
      }

      setIsModalOpen(false);
      loadCategories();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save category.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategory = async (id, catName) => {
    if (window.confirm(`Are you sure you want to delete category "${catName}"?`)) {
      try {
        await categoryService.deleteCategory(id);
        setSuccessMsg(`Category "${catName}" deleted.`);
        loadCategories();
        setTimeout(() => setSuccessMsg(''), 3500);
      } catch (err) {
        alert(err.message || 'Failed to delete category.');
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

        {/* Right Content Panel (Screen 10) */}
        <div
          className="card"
          style={{
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
          }}
        >
          {/* Header with "+ Add Category" Button (Screen 10) */}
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
              <h1 style={{ fontSize: '1.85rem', marginBottom: '0.25rem' }}>Categories</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Organize your artisan marketplace into craft categories and disciplines.
              </p>
            </div>

            <button onClick={handleOpenAddModal} className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
              <Plus size={16} /> Add Category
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

          {/* Categories Table (Screen 10) */}
          {loading ? (
            <LoadingSpinner text="Loading craft categories..." />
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
                    <th>Products</th>
                    <th style={{ textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat._id}>
                      <td>
                        <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                      </td>
                      <td>
                        <img
                          src={cat.image}
                          alt={cat.name}
                          style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                        />
                      </td>
                      <td>
                        <span style={{ fontWeight: '700', color: 'var(--text-main)', display: 'block' }}>
                          {cat.name}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          slug: {cat.slug}
                        </span>
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                        {cat.productCount !== undefined ? cat.productCount : 0}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
                          <button
                            onClick={() => handleOpenEditModal(cat)}
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.3rem 0.65rem' }}
                            title="Edit Category"
                          >
                            <Edit2 size={13} /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat._id, cat.name)}
                            className="btn btn-danger btn-sm"
                            style={{ padding: '0.3rem 0.65rem', backgroundColor: '#FEE2E2', color: '#991B1B', border: 'none' }}
                            title="Delete Category"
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

      {/* Add / Edit Category Modal */}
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
              maxWidth: '520px',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              <h2 style={{ fontSize: '1.3rem' }}>
                {editingCategory ? 'Edit Craft Category' : 'Add New Category'}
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
                <label className="form-label">Category Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Handmade Decor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Description</label>
                <textarea
                  rows="3"
                  placeholder="Short description of this category..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-control"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary btn-sm">
                  {submitting ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}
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

export default AdminCategoriesPage;
