import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { useAuthStore } from '../../store/authStore'
import { ToastContext } from '../layout/Layout'

export default function ProductCard({ product }) {
  const navigate    = useNavigate()
  const addItem     = useCartStore((s) => s.addItem)
  const isLoggedIn  = useAuthStore((s) => s.isLoggedIn)

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    if (!isLoggedIn()) {
      navigate('/login')
      return
    }
    try {
      await addItem(product.id, 1)
      ToastContext.addToast(`"${product.name}" added to cart`, 'success')
    } catch {
      ToastContext.addToast('Could not add to cart', 'danger')
    }
  }

  return (
    <div
      className="card product-card h-100 border-0 shadow-sm"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <img
        src={product.imageUrl || 'https://placehold.co/400x200?text=No+Image'}
        alt={product.name}
        className="card-img-top product-img"
        onError={(e) => { e.target.src = 'https://placehold.co/400x200?text=No+Image' }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title mb-1 fw-semibold">{product.name}</h6>
        <p className="card-text text-muted small mb-2 flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </p>
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <span className="fw-bold text-primary fs-6">₹{product.price.toLocaleString()}</span>
          {product.stock > 0 ? (
            <button
              className="btn btn-primary btn-sm"
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart-plus me-1" />Add
            </button>
          ) : (
            <span className="badge bg-secondary">Out of stock</span>
          )}
        </div>
        {product.stock > 0 && product.stock < 10 && (
          <small className="text-warning mt-1">
            <i className="bi bi-exclamation-triangle me-1" />Only {product.stock} left
          </small>
        )}
      </div>
    </div>
  )
}