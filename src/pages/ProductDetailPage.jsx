import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProduct, getCategories } from '../services/productService'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { ToastContext } from '../components/layout/Layout'
import Spinner from '../components/ui/Spinner'

export default function ProductDetailPage() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const [product, setProduct]   = useState(null)
  const [category, setCategory] = useState(null)
  const [qty, setQty]           = useState(1)
  const [loading, setLoading]   = useState(true)
  const [adding, setAdding]     = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const token   = useAuthStore((s) => s.token)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    getProduct(id)
      .then(async ({ data }) => {
        setProduct(data)
        if (data.categoryId) {
          const cats = await getCategories()
          setCategory(cats.data.find((c) => c.id === data.categoryId) || null)
        }
      })
      .catch(() => navigate('/404'))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = async () => {
    if (!token) { navigate('/login'); return }
    setAdding(true)
    try {
      await addItem(product.id, qty)
      ToastContext.addToast(`"${product.name}" added to cart`, 'success')
    } catch {
      ToastContext.addToast('Could not add to cart', 'danger')
    } finally {
      setAdding(false)
    }
  }

  if (loading) return <Spinner fullPage />
  if (!product) return null

  return (
    <div className="page-enter">
      <button className="btn btn-link ps-0 text-muted mb-3" onClick={() => navigate(-1)}>
        <i className="bi bi-arrow-left me-1" />Back
      </button>

      <div className="row g-4">
        <div className="col-md-5">
          <img
            src={product.imageUrl || 'https://placehold.co/500x400?text=No+Image'}
            alt={product.name}
            className="img-fluid rounded-3 shadow-sm w-100"
            style={{ maxHeight: 380, objectFit: 'cover' }}
            onError={(e) => { e.target.src = 'https://placehold.co/500x400?text=No+Image' }}
          />
        </div>
        <div className="col-md-7">
          {category && (
            <span className="badge bg-primary-subtle text-primary mb-2">{category.name}</span>
          )}
          <h2 className="fw-bold mb-1">{product.name}</h2>
          <p className="text-muted mb-3">{product.description}</p>
          <h3 className="text-primary fw-bold mb-3">₹{product.price.toLocaleString()}</h3>

          {product.stock > 0 ? (
            <>
              <div className="d-flex align-items-center gap-3 mb-4">
                <label className="fw-semibold small">Qty:</label>
                <div className="input-group" style={{ width: 130 }}>
                  <button className="btn btn-outline-secondary" disabled={qty <= 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span className="input-group-text px-3">{qty}</span>
                  <button className="btn btn-outline-secondary" disabled={qty >= product.stock}
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
                </div>
                {product.stock < 10 && (
                  <small className="text-warning">
                    <i className="bi bi-exclamation-triangle me-1" />Only {product.stock} left
                  </small>
                )}
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-primary px-4" onClick={handleAddToCart} disabled={adding}>
                  {adding ? <Spinner /> : <><i className="bi bi-cart-plus me-2" />Add to Cart</>}
                </button>
                <button className="btn btn-outline-primary px-4" onClick={async () => {
                  if (!token) { navigate('/login'); return }
                  await handleAddToCart()
                  navigate('/cart')
                }}>
                  Buy Now
                </button>
              </div>
            </>
          ) : (
            <span className="badge bg-secondary fs-6 px-3 py-2">Out of Stock</span>
          )}

          <hr className="my-4" />
          <div className="d-flex gap-4 text-muted small">
            <span><i className="bi bi-truck me-1" />Free shipping above ₹500</span>
            <span><i className="bi bi-shield-check me-1" />Secure checkout</span>
          </div>
        </div>
      </div>
    </div>
  )
}
