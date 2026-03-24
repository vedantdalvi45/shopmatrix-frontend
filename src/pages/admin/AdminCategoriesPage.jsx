import { useEffect, useState } from 'react'
import {
  getCategories, createCategory, updateCategory, deleteCategory
} from '../../services/productService'
import CategoryForm from '../../components/admin/CategoryForm'
import { ToastContext } from '../../components/layout/Layout'
import Spinner from '../../components/ui/Spinner'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading]       = useState(true)
  const [showForm, setShowForm]     = useState(false)
  const [editing, setEditing]       = useState(null)
  const [deleting, setDeleting]     = useState(null)

  const load = () => {
    setLoading(true)
    getCategories()
      .then(({ data }) => setCategories(data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleSave = async (formData) => {
    if (editing) {
      await updateCategory(editing.id, formData)
      ToastContext.addToast('Category updated', 'success')
    } else {
      await createCategory(formData)
      ToastContext.addToast('Category created', 'success')
    }
    setShowForm(false)
    setEditing(null)
    load()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return
    setDeleting(id)
    try {
      await deleteCategory(id)
      ToastContext.addToast('Category deleted', 'info')
      load()
    } catch {
      ToastContext.addToast('Failed to delete', 'danger')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h4 className="fw-bold mb-0">
          <i className="bi bi-tags me-2 text-primary" />Categories
          <span className="text-muted fw-normal fs-6 ms-2">({categories.length})</span>
        </h4>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => { setEditing(null); setShowForm(true) }}
        >
          <i className="bi bi-plus-lg me-1" />New Category
        </button>
      </div>

      {loading ? (
        <Spinner fullPage />
      ) : (
        <div className="row g-3">
          {categories.length === 0 ? (
            <p className="text-muted">No categories yet.</p>
          ) : categories.map((cat) => (
            <div key={cat.id} className="col-12 col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex gap-3 align-items-start">
                  <img
                    src={cat.imageUrl || 'https://placehold.co/56x56?text=Cat'}
                    alt={cat.name}
                    className="rounded"
                    style={{ width: 56, height: 56, objectFit: 'cover', flexShrink: 0 }}
                    onError={(e) => { e.target.src = 'https://placehold.co/56x56?text=Cat' }}
                  />
                  <div className="flex-grow-1 overflow-hidden">
                    <div className="fw-semibold">{cat.name}</div>
                    <small className="text-muted d-block text-truncate">{cat.description || '—'}</small>
                  </div>
                  <div className="d-flex gap-1 flex-shrink-0">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => { setEditing(cat); setShowForm(true) }}
                    >
                      <i className="bi bi-pencil" />
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      disabled={deleting === cat.id}
                      onClick={() => handleDelete(cat.id)}
                    >
                      {deleting === cat.id ? <Spinner /> : <i className="bi bi-trash" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <CategoryForm
          category={editing}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditing(null) }}
        />
      )}
    </div>
  )
}