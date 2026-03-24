import ProductCard from './ProductCard'

function SkeletonCard() {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="skeleton" style={{ height: 200 }} />
      <div className="card-body">
        <div className="skeleton mb-2" style={{ height: 18, width: '70%' }} />
        <div className="skeleton mb-1" style={{ height: 14, width: '100%' }} />
        <div className="skeleton mb-3" style={{ height: 14, width: '80%' }} />
        <div className="d-flex justify-content-between">
          <div className="skeleton" style={{ height: 24, width: 60 }} />
          <div className="skeleton" style={{ height: 32, width: 70 }} />
        </div>
      </div>
    </div>
  )
}

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return (
      <div className="row g-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="col-6 col-md-4 col-lg-3">
            <SkeletonCard />
          </div>
        ))}
      </div>
    )
  }

  if (!products.length) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-search display-4 text-muted" />
        <p className="text-muted mt-3">No products found.</p>
      </div>
    )
  }

  return (
    <div className="row g-3">
      {products.map((p) => (
        <div key={p.id} className="col-6 col-md-4 col-lg-3">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}