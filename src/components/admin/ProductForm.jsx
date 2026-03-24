import { useState, useEffect } from 'react'
import Spinner from '../ui/Spinner'

const empty = { name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' }

export default function ProductForm({ product, categories, onSave, onClose }) {
  const [form, setForm]   = useState(empty)
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  useEffect(() => {
    setForm(product
      ? { ...product, price: product.price, stock: product.stock }
      : empty
    )
    setError('')
  }, [product])

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave({
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{product ? 'Edit Product' : 'New Product'}</h5>
            <button className="btn-close" onClick={onClose} />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger py-2 small">{error}</div>}
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold">Name</label>
                  <input className="form-control" required value={form.name} onChange={set('name')} />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea className="form-control" rows={3} value={form.description} onChange={set('description')} />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Price (₹)</label>
                  <input className="form-control" type="number" min="0" step="0.01" required value={form.price} onChange={set('price')} />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Stock</label>
                  <input className="form-control" type="number" min="0" required value={form.stock} onChange={set('stock')} />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Category</label>
                  <select className="form-select" required value={form.categoryId} onChange={set('categoryId')}>
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Image URL</label>
                  <input className="form-control" type="url" value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://..." />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <Spinner /> : (product ? 'Save Changes' : 'Create Product')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}