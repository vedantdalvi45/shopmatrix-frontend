import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'

export default function Navbar() {
  const token    = useAuthStore((s) => s.token)
  const username = useAuthStore((s) => s.username)
  const roles    = useAuthStore((s) => s.roles ?? [])
  const logout   = useAuthStore((s) => s.logout)
  const items    = useCartStore((s) => s.items)
  const navigate = useNavigate()

  const isLoggedIn = !!token
  const isAdmin    = roles.includes('ROLE_ADMIN')
  const itemCount  = items.reduce((sum, i) => sum + i.quantity, 0)

  const handleLogout = () => {
    logout()
    useCartStore.getState().reset()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-5 text-primary" to="/">
          <i className="bi bi-bag-heart-fill me-2" />
          ShopMatrix
        </Link>

        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto gap-1">
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">Products</NavLink>
            </li>
            {isLoggedIn && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/orders">My Orders</NavLink>
              </li>
            )}
            {isAdmin && (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                  Admin
                </a>
                <ul className="dropdown-menu shadow-sm">
                  <li>
                    <Link className="dropdown-item" to="/admin/products">
                      <i className="bi bi-box-seam me-2 text-muted" />Products
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/categories">
                      <i className="bi bi-tags me-2 text-muted" />Categories
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/orders">
                      <i className="bi bi-receipt me-2 text-muted" />Orders
                    </Link>
                  </li>
                </ul>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link to="/cart" className="btn btn-outline-primary position-relative">
                  <i className="bi bi-cart3" />
                  {itemCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {itemCount}
                    </span>
                  )}
                </Link>
                <div className="dropdown">
                  <button className="btn btn-outline-secondary dropdown-toggle"
                    data-bs-toggle="dropdown">
                    <i className="bi bi-person-circle me-1" />{username}
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <i className="bi bi-person me-2 text-muted" />Profile
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2" />Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn btn-outline-primary btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
