import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="text-center py-5 page-enter">
      <div className="display-1 fw-bold text-primary">404</div>
      <h4 className="fw-bold mt-2 mb-2">Page not found</h4>
      <p className="text-muted mb-4">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary px-4">
        <i className="bi bi-house me-2" />Go Home
      </Link>
    </div>
  )
}