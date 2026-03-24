import { useState, useEffect } from 'react'
import Spinner from '../ui/Spinner'

const empty = { name: '', description: '', imageUrl: '' }

export default function CategoryForm({ category, onSave, onClose }) {
  const [form, setForm]   = useState(empty)
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  useEffect(() => {
    setForm(category || empty)
    setError('')
  }, [category])

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave(form)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{category ? 'Edit Category' : 'New Category'}</h5>
            <button className="btn-close" onClick={onClose} />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger py-2 small">{error}</div>}
              <div className="mb-3">
                <label className="form-label small fw-semibold">Name</label>
                <input className="form-control" required value={form.name} onChange={set('name')} />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Description</label>
                <textarea className="form-control" rows={2} value={form.description} onChange={set('description')} />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Image URL</label>
                <input className="form-control" type="url" value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://..." />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <Spinner /> : (category ? 'Save Changes' : 'Create Category')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}