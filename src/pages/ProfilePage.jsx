import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import { ToastContext } from '../components/layout/Layout'
import Spinner from '../components/ui/Spinner'

export default function ProfilePage() {
  const [user, setUser]     = useState(null)
  const [form, setForm]     = useState({ firstName: '', lastName: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const { username, roles }   = useAuthStore()

  useEffect(() => {
    getProfile()
      .then(({ data }) => { setUser(data); setForm({ firstName: data.firstName, lastName: data.lastName }) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await updateProfile(form)
      setUser(data)
      ToastContext.addToast('Profile updated successfully', 'success')
    } catch {
      ToastContext.addToast('Failed to update profile', 'danger')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner fullPage />

  return (
    <div className="page-enter" style={{ maxWidth: 540 }}>
      <h4 className="fw-bold mb-4">
        <i className="bi bi-person-circle me-2 text-primary" />My Profile
      </h4>

      <div className="card border-0 shadow-sm p-4 mb-4">
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
            style={{ width: 56, height: 56, fontSize: 22 }}>
            {username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="fw-semibold">{user?.firstName} {user?.lastName}</div>
            <div className="text-muted small">@{username}</div>
            <div className="mt-1">
              {roles.map((r) => (
                <span key={r} className="badge bg-primary-subtle text-primary me-1 small">
                  {r.replace('ROLE_', '')}
                </span>
              ))}
            </div>
          </div>
        </div>
        <hr />
        <div className="small text-muted">
          <div className="mb-1"><i className="bi bi-envelope me-2" />{user?.email}</div>
        </div>
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-semibold mb-3">Edit Profile</h5>
        <form onSubmit={handleSave}>
          <div className="row g-3 mb-3">
            <div className="col-6">
              <label className="form-label small fw-semibold">First Name</label>
              <input className="form-control" value={form.firstName} onChange={set('firstName')} />
            </div>
            <div className="col-6">
              <label className="form-label small fw-semibold">Last Name</label>
              <input className="form-control" value={form.lastName} onChange={set('lastName')} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? <Spinner /> : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  )
}