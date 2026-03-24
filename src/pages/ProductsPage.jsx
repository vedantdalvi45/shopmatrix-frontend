import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts, getCategories, getProductsByCategory } from '../services/productService'
import ProductGrid from '../components/product/ProductGrid'

export default function ProductsPage() {
  const [products, setProducts]     = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCat = searchParams.get('category') || ''

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const req = activeCat ? getProductsByCategory(activeCat) : getProducts()
    req
      .then(({ data }) => setProducts(data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [activeCat])

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  )

  const selectCategory = (id) => {
    setSearch('')
    if (id) setSearchParams({ category: id })
    else setSearchParams({})
  }

  return (
    <div className="page-enter">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <h4 className="fw-bold mb-0">
          {activeCat
            ? (categories.find((c) => c.id === activeCat)?.name || 'Products')
            : 'All Products'}
          {!loading && <span className="text-muted fw-normal fs-6 ms-2">({filtered.length})</span>}
        </h4>

        {/* Search */}
        <div className="input-group" style={{ maxWidth: 280 }}>
          <span className="input-group-text bg-white">
            <i className="bi bi-search text-muted" />
          </span>
          <input
            className="form-control border-start-0"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category pills */}
      {categories.length > 0 && (
        <div className="d-flex flex-wrap gap-2 mb-4">
          <button
            className={`btn btn-sm ${!activeCat ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => selectCategory('')}
          >All</button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`btn btn-sm ${activeCat === c.id ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => selectCategory(c.id)}
            >{c.name}</button>
          ))}
        </div>
      )}

      <ProductGrid products={filtered} loading={loading} />
    </div>
  )
}