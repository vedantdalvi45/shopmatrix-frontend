import { useEffect, useState } from 'react'
import {
  getProducts, getCategories,
  createProduct, updateProduct, deleteProduct
} from '../../services/productService'
import ProductForm from '../../components/admin/ProductForm'
import { ToastContext } from '../../components/layout/Layout'
import Spinner from '../../components/ui/Spinner'

export default function AdminProductsPage() {
  const [products, setProducts]     = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading]       = useState(true)
  const [showForm, setShowForm]     = useState(false)
  const [editing, setEditing]       = useState(null)
  const [search, setSearch]         = useState('')
  const [deleting, setDeleting]     = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const [p, c] = await Promise.all([getProducts(), getCategories()])
      setProducts(p.data)
      setCategories(c.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const catName = (id) => categories.find((c) => c.id === id)?.name || '—'

  const handleSave = async (formData) => {
    if (editing) {
      await updateProduct(editing.id, formData)
      ToastContext.addToast('Product updated', 'success')
    } else {
      await createProduct(formData)
      ToastContext.addToast('Product created', 'success')
    }
    setShowForm(false)
    setEditing(null)
    load()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    setDeleting(id)
    try {
      await deleteProduct(id)
      ToastContext.addToast('Product deleted', 'info')
      load()
    } catch {
      ToastContext.addToast('Failed to delete', 'danger')
    } finally {
      setDeleting(null)
    }
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <h4 className="fw-bold mb-0">
          <i className="bi bi-box-seam me-2 text-primary" />Products
          <span className="text-muted fw-normal fs-6 ms-2">({products.length})</span>
        </h4>
        <div className="d-flex gap-2">
          <input
            className="form-control form-control-sm"
            style={{ width: 200 }}
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn btn-primary btn-sm"
            onClick={() => { setEditing(null); setShowForm(true) }}
          >
            <i className="bi bi-plus-lg me-1" />New Product
          </button>
        </div>
      </div>

      {loading ? (
        <Spinner fullPage />
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="small text-muted fw-semibold">Name</th>
                  <th className="small text-muted fw-semibold">Category</th>
                  <th className="small text-muted fw-semibold">Price</th>
                  <th className="small text-muted fw-semibold">Stock</th>
                  <th className="small text-muted fw-semibold text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={5} className="text-center text-muted py-4">No products found</td></tr>
                ) : filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={p.imageUrl || 'https://placehold.co/40x40?text=?'}
                          alt={p.name}
                          className="rounded"
                          style={{ width: 36, height: 36, objectFit: 'cover' }}
                          onError={(e) => { e.target.src = 'https://placehold.co/40x40?text=?' }}
                        />
                        <span className="fw-semibold small">{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge bg-light text-dark border small">{catName(p.categoryId)}</span></td>
                    <td className="fw-semibold text-primary small">₹{p.price.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${p.stock === 0 ? 'bg-danger' : p.stock < 10 ? 'bg-warning text-dark' : 'bg-success'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-outline-secondary btn-sm me-1"
                        onClick={() => { setEditing(p); setShowForm(true) }}
                      >
                        <i className="bi bi-pencil" />
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        disabled={deleting === p.id}
                        onClick={() => handleDelete(p.id)}
                      >
                        {deleting === p.id ? <Spinner /> : <i className="bi bi-trash" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showForm && (
        <ProductForm
          product={editing}
          categories={categories}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditing(null) }}
        />
      )}
    </div>
  )
}