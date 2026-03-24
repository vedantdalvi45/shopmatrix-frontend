import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import { useCartStore } from '../store/cartStore'

export default function LoginPage() {
  const [form, setForm]       = useState({ username: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const authLogin = useAuthStore((s) => s.login)
  const fetchCart = useCartStore((s) => s.fetchCart)
  const navigate  = useNavigate()

  const set = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await login(form)
      authLogin(data.token, data.username, data.roles)
      await fetchCart()
      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Invalid username or password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center page-enter"
      style={{ minHeight: '82vh' }}
    >
      <div className="w-100" style={{ maxWidth: 420 }}>

        {/* Card */}
        <div className="card border-0 shadow p-4 p-md-5">

          {/* Header */}
          <div className="text-center mb-4">
            <div
              className="rounded-circle bg-primary bg-opacity-10 d-inline-flex
                          align-items-center justify-content-center mb-3"
              style={{ width: 60, height: 60 }}
            >
              <i className="bi bi-bag-heart-fill text-primary fs-4" />
            </div>
            <h4 className="fw-bold mb-1">Welcome back</h4>
            <p className="text-muted small mb-0">Sign in to your ShopMatrix account</p>
          </div>

          {/* Error alert */}
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small mb-3">
              <i className="bi bi-exclamation-circle-fill flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-person text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 bg-light"
                  placeholder="your_username"
                  required
                  autoFocus
                  value={form.username}
                  onChange={set('username')}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-lock text-muted" />
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0 bg-light"
                  placeholder="••••••••"
                  required
                  value={form.password}
                  onChange={set('password')}
                />
                <button
                  type="button"
                  className="input-group-text bg-light border-start-0"
                  onClick={() => setShowPass((v) => !v)}
                  tabIndex={-1}
                >
                  <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'} text-muted`} />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" />
                  Signing in…
                </>
              ) : (
                <><i className="bi bi-box-arrow-in-right me-2" />Sign In</>
              )}
            </button>
          </form>

          <div className="d-flex align-items-center my-3">
            <hr className="flex-grow-1" />
            <small className="text-muted mx-2">or</small>
            <hr className="flex-grow-1" />
          </div>

          <p className="text-center small text-muted mb-0">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary fw-semibold text-decoration-none">
              Create one
            </Link>
          </p>
        </div>

        {/* Demo credentials hint */}
        <div className="text-center mt-3">
          <small className="text-muted">
            Default admin — <code className="text-secondary">admin</code> /{' '}
            <code className="text-secondary">admin123</code>
          </small>
        </div>

      </div>
    </div>
  )
}