import { Link, NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const getIsAdmin = useAuthStore((state) => state.getIsAdmin);
  const logout = useAuthStore((state) => state.logout);

  const isLoggedIn = !!token;
  const isAdmin = getIsAdmin(); // Uses the Master Key logic

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm sticky-top py-2">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">ShopMatrix</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/products">Products</NavLink></li>
            
            {/* 🛡️ THIS LINK SHOULD NOW APPEAR */}
            {isAdmin && (
              <li className="nav-item">
                <Link className="nav-link text-danger fw-bold" to="/admin/products">
                  <i className="bi bi-shield-lock me-1"></i> Admin Panel
                </Link>
              </li>
            )}

            {isLoggedIn && !isAdmin && (
              <li className="nav-item"><NavLink className="nav-link" to="/orders">My Orders</NavLink></li>
            )}
          </ul>

          <div className="d-flex align-items-center">
            {isLoggedIn ? (
              <div className="dropdown">
                <button className="btn btn-outline-dark dropdown-toggle rounded-pill px-3" data-bs-toggle="dropdown">
                  {username}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  {isAdmin && <li className="dropdown-header text-danger fw-bold">ADMIN ACCESS</li>}
                  <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={() => logout()}>Logout</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary rounded-pill px-4">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}