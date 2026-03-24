import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getCategories, getProducts } from '../services/productService'
import ProductCard from '../components/product/ProductCard'

function SkeletonCard() {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="skeleton" style={{ height: 180 }} />
      <div className="card-body">
        <div className="skeleton mb-2" style={{ height: 16, width: '65%' }} />
        <div className="skeleton mb-1" style={{ height: 13, width: '100%' }} />
        <div className="skeleton mb-3" style={{ height: 13, width: '80%' }} />
        <div className="d-flex justify-content-between">
          <div className="skeleton" style={{ height: 22, width: 55 }} />
          <div className="skeleton" style={{ height: 30, width: 65 }} />
        </div>
      </div>
    </div>
  )
}

const FEATURES = [
  { icon: 'bi-truck',                title: 'Free Shipping',    sub: 'On orders above ₹500'    },
  { icon: 'bi-shield-check',         title: 'Secure Payments',  sub: 'JWT-secured checkout'    },
  { icon: 'bi-arrow-counterclockwise', title: 'Easy Returns',   sub: '7-day return policy'     },
  { icon: 'bi-headset',              title: '24/7 Support',     sub: 'Always here to help'     },
]

export default function HomePage() {
  const [categories, setCategories]   = useState([])
  const [featured, setFeatured]       = useState([])
  const [loadingCats, setLoadingCats] = useState(true)
  const [loadingProds, setLoadingProds] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories(data))
      .catch(() => {})
      .finally(() => setLoadingCats(false))

    getProducts()
      .then(({ data }) => setFeatured(data.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoadingProds(false))
  }, [])

  return (
    <div className="page-enter">

      {/* ── Hero ───────────────────────────────────────────────── */}
      <div className="rounded-4 bg-primary text-white px-4 px-md-5 py-5 mb-5 position-relative overflow-hidden">
        {/* decorative circles */}
        <div
          className="position-absolute rounded-circle bg-white bg-opacity-10"
          style={{ width: 260, height: 260, top: -80, right: -60 }}
        />
        <div
          className="position-absolute rounded-circle bg-white bg-opacity-10"
          style={{ width: 140, height: 140, bottom: -50, right: 100 }}
        />

        <div className="position-relative" style={{ maxWidth: 520 }}>
          <span className="badge bg-white text-primary mb-3 px-3 py-2 small fw-semibold">
            🛍️ New arrivals every week
          </span>
          <h1 className="display-5 fw-bold mb-3 lh-sm">
            Shop Smarter<br />with ShopMatrix
          </h1>
          <p className="opacity-75 mb-4 fs-6">
            Discover thousands of products across all categories — delivered fast, priced right.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <button
              className="btn btn-light fw-semibold px-4 py-2"
              onClick={() => navigate('/products')}
            >
              Shop Now <i className="bi bi-arrow-right ms-1" />
            </button>
            <button
              className="btn btn-outline-light px-4 py-2"
              onClick={() => navigate('/register')}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>

      {/* ── Categories ─────────────────────────────────────────── */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-bold mb-0">Shop by Category</h5>
        <Link to="/products" className="small text-primary text-decoration-none">
          View all <i className="bi bi-arrow-right" />
        </Link>
      </div>

      <div className="row g-3 mb-5">
        {loadingCats
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="col-6 col-md-3">
                <div className="card border-0 shadow-sm p-3">
                  <div className="skeleton mx-auto mb-2" style={{ height: 56, width: 80 }} />
                  <div className="skeleton mx-auto" style={{ height: 14, width: '60%' }} />
                </div>
              </div>
            ))
          : categories.length === 0
          ? <p className="text-muted small">No categories available.</p>
          : categories.map((cat) => (
              <div key={cat.id} className="col-6 col-md-3">
                <div
                  className="card border-0 shadow-sm text-center p-3 product-card h-100"
                  onClick={() => navigate(`/products?category=${cat.id}`)}
                >
                  <img
                    src={cat.imageUrl || 'https://placehold.co/100x70?text=Cat'}
                    alt={cat.name}
                    className="mx-auto mb-2 rounded"
                    style={{ height: 56, width: 'auto', objectFit: 'contain' }}
                    onError={(e) => { e.target.src = 'https://placehold.co/100x70?text=Cat' }}
                  />
                  <div className="fw-semibold small">{cat.name}</div>
                  {cat.description && (
                    <div className="text-muted mt-1" style={{ fontSize: '0.72rem' }}>
                      {cat.description}
                    </div>
                  )}
                </div>
              </div>
            ))
        }
      </div>

      {/* ── Featured Products ──────────────────────────────────── */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-bold mb-0">Featured Products</h5>
        <Link to="/products" className="small text-primary text-decoration-none">
          View all <i className="bi bi-arrow-right" />
        </Link>
      </div>

      <div className="row g-3 mb-5">
        {loadingProds
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="col-6 col-md-3"><SkeletonCard /></div>
            ))
          : featured.length === 0
          ? <p className="text-muted small">No products yet.</p>
          : featured.map((p) => (
              <div key={p.id} className="col-6 col-md-3">
                <ProductCard product={p} />
              </div>
            ))
        }
      </div>

      {/* ── Features strip ─────────────────────────────────────── */}
      <div className="row g-3">
        {FEATURES.map(({ icon, title, sub }) => (
          <div key={title} className="col-6 col-md-3">
            <div className="card border-0 bg-light h-100 p-3 text-center">
              <i className={`bi ${icon} fs-2 text-primary mb-2`} />
              <div className="fw-semibold small">{title}</div>
              <div className="text-muted" style={{ fontSize: '0.75rem' }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}