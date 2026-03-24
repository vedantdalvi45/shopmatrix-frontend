import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { placeOrder } from '../../services/orderService'
import { ToastContext } from '../layout/Layout'
import Spinner from '../ui/Spinner'

export default function CartSummary() {
  const items     = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const [placing, setPlacing] = useState(false)
  const navigate = useNavigate()

  const subtotal   = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const shipping   = subtotal > 500 ? 0 : 49
  const grandTotal = subtotal + shipping

  const handlePlaceOrder = async () => {
    if (!items.length) return
    setPlacing(true)
    try {
      await placeOrder()
      await clearCart()
      ToastContext.addToast('Order placed successfully!', 'success')
      navigate('/orders')
    } catch {
      ToastContext.addToast('Failed to place order. Try again.', 'danger')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="card border-0 shadow-sm cart-sticky">
      <div className="card-body">
        <h5 className="card-title mb-3">Order Summary</h5>
        <div className="d-flex justify-content-between mb-2 small">
          <span className="text-muted">Subtotal ({items.length} items)</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="d-flex justify-content-between mb-2 small">
          <span className="text-muted">Shipping</span>
          <span className={shipping === 0 ? 'text-success' : ''}>
            {shipping === 0 ? 'Free' : `₹${shipping}`}
          </span>
        </div>
        {shipping > 0 && (
          <small className="text-muted d-block mb-2">
            Free shipping on orders above ₹500
          </small>
        )}
        <hr />
        <div className="d-flex justify-content-between fw-bold mb-3">
          <span>Total</span>
          <span className="text-primary">₹{grandTotal.toLocaleString()}</span>
        </div>
        <button
          className="btn btn-primary w-100"
          disabled={!items.length || placing}
          onClick={handlePlaceOrder}
        >
          {placing ? <Spinner /> : <><i className="bi bi-bag-check me-2" />Place Order</>}
        </button>
      </div>
    </div>
  )
}
