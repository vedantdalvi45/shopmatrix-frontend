import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function CategoryProductsPage() {
  const { categoryId } = useParams(); // Get the ID from the URL
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    // Call the specific category endpoint from your Spring Boot backend
    fetch(`http://localhost:8080/products/category/${categoryId}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch category products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [categoryId]); // Re-run if the user clicks a different category

  if (loading) return <div className="text-center mt-5 fs-4 text-muted py-5"><div className="spinner-border text-primary" role="status"></div><br/>Loading products...</div>;
  if (error) return <div className="text-center mt-5 fs-4 text-danger py-5"><i className="bi bi-exclamation-triangle-fill"></i> Error: {error}</div>;

  return (
    <div className="container py-4" style={{ backgroundColor: '#f4f5f7', minHeight: '100vh' }}>
      
      <div className="d-flex justify-content-between align-items-end border-bottom pb-3 mb-4">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: '#0f1111' }}>Category Results</h2>
          <span className="text-muted small">Showing {products.length} products in this category</span>
        </div>
        <Link to="/products" className="btn btn-outline-secondary btn-sm rounded-1">
          View All Products
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-5 bg-white border rounded-3 text-muted">
          <i className="bi bi-box-seam fs-1 mb-3 d-block"></i>
          <h5>No products found in this category yet.</h5>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {products.map(product => (
            <div key={product.id} className="col">
              <div className="card h-100 border rounded-3 bg-white" style={{ borderColor: '#e3e8ee' }}>
                <Link to={`/products/${product.id}`} className="p-3 text-center bg-white" style={{ height: '200px' }}>
                  <img 
                    src={product.imageUrl || 'https://via.placeholder.com/250'} 
                    alt={product.name} 
                    className="img-fluid h-100"
                    style={{ objectFit: 'contain', mixBlendMode: 'multiply' }}
                  />
                </Link>

                <div className="card-body border-top d-flex flex-column">
                  <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
                    <h6 className="card-title mb-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.name}
                    </h6>
                  </Link>
                  <div className="mt-auto">
                    <div className="d-flex align-items-start mt-2 mb-3">
                      <span className="small fw-bold mt-1">₹</span>
                      <span className="fs-4 fw-bold text-danger">
                        {Math.floor(product.price).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <Link to={`/products/${product.id}`} className="btn w-100 rounded-1 fw-medium text-dark border shadow-sm" style={{ backgroundColor: '#fff' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}