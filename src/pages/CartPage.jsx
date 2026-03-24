import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import Spinner from '../components/ui/Spinner'

export default function CartPage() {
  const { items, loading, fetchCart } = useCartStore()

  useEffect(() => { fetchCart() }, [])

  if (loading) return <Spinner fullPage />

  return (
    <div className="page-enter">
      <h4 className="fw-bold mb-4">
        <i className="bi bi-cart3 me-2 text-primary" />Shopping Cart
        <span className="text-muted fw-normal fs-6 ms-2">({items.length} items)</span>
      </h4>

      {items.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x display-3 text-muted" />
          <p className="text-muted mt-3 mb-4">Your cart is empty</p>
          <Link to="/products" className="btn btn-primary px-4">
            <i className="bi bi-bag me-2" />Browse Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm p-3">
              {items.map((item) => (
                <CartItem key={item.productId} item={item} />
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  )
}