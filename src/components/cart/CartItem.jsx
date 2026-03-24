import { useState } from 'react'
import { useCartStore } from '../../store/cartStore'
import { ToastContext } from '../layout/Layout'

export default function CartItem({ item }) {
  const { updateItem, removeItem } = useCartStore()
  const [loading, setLoading] = useState(false)

  const handleQty = async (qty) => {
    if (qty < 1) return
    setLoading(true)
    try {
      await updateItem(item.productId, qty)
    } catch {
      ToastContext.addToast('Failed to update quantity', 'danger')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async () => {
    setLoading(true)
    try {
      await removeItem(item.productId)
      ToastContext.addToast(`"${item.productName}" removed from cart`, 'info')
    } catch {
      ToastContext.addToast('Failed to remove item', 'danger')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex align-items-center gap-3 py-3 border-bottom">
      <img
        src={item.imageUrl || 'https://placehold.co/80x80?text=?'}
        alt={item.productName}
        className="rounded"
        style={{ width: 72, height: 72, objectFit: 'cover' }}
        onError={(e) => { e.target.src = 'https://placehold.co/80x80?text=?' }}
      />
      <div className="flex-grow-1">
        <p className="mb-0 fw-semibold">{item.productName}</p>
        <small className="text-muted">₹{item.price.toLocaleString()} each</small>
      </div>

      {/* Qty stepper */}
      <div className="input-group" style={{ width: 120 }}>
        <button
          className="btn btn-outline-secondary btn-sm"
          disabled={loading || item.quantity <= 1}
          onClick={() => handleQty(item.quantity - 1)}
        >−</button>
        <span className="input-group-text px-3 small">{item.quantity}</span>
        <button
          className="btn btn-outline-secondary btn-sm"
          disabled={loading}
          onClick={() => handleQty(item.quantity + 1)}
        >+</button>
      </div>

      <span className="fw-bold text-primary" style={{ minWidth: 80, textAlign: 'right' }}>
        ₹{(item.price * item.quantity).toLocaleString()}
      </span>

      <button
        className="btn btn-outline-danger btn-sm"
        disabled={loading}
        onClick={handleRemove}
      >
        <i className="bi bi-trash" />
      </button>
    </div>
  )
}