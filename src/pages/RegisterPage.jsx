import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import Spinner from '../components/ui/Spinner'

const empty = { username: '', email: '', password: '', firstName: '', lastName: '' }

export default function RegisterPage() {
  const [form, setForm]     = useState(empty)
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const authLogin = useAuthStore((s) => s.login)
  const navigate  = useNavigate()

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await register(form)
      authLogin(data.token, data.username, data.roles)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center page-enter" style={{ minHeight: '70vh' }}>
      <div className="card border-0 shadow-sm p-4" style={{ width: '100%', maxWidth: 460 }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-plus-fill text-primary display-5" />
          <h4 className="fw-bold mt-2">Create an Account</h4>
          <p className="text-muted small">Join ShopMatrix today</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small d-flex align-items-center gap-2">
            <i className="bi bi-exclamation-circle" />{error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col-6">
              <label className="form-label small fw-semibold">First Name</label>
              <input className="form-control" required value={form.firstName} onChange={set('firstName')} />
            </div>
            <div className="col-6">
              <label className="form-label small fw-semibold">Last Name</label>
              <input className="form-control" required value={form.lastName} onChange={set('lastName')} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Username</label>
            <input className="form-control" required value={form.username} onChange={set('username')} />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Email</label>
            <input type="email" className="form-control" required value={form.email} onChange={set('email')} />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-semibold">Password</label>
            <input type="password" className="form-control" required minLength={6} value={form.password} onChange={set('password')} />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? <Spinner /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-muted small mt-3 mb-0">
          Already have an account? <Link to="/login" className="text-primary fw-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}