import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function HomePage() {
  // 1. UPDATED: Get 'roles' to differentiate Admin vs Customer
  const { isLoggedIn, username, roles } = useAuthStore();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to check admin status reactively
  const isAdmin = Array.isArray(roles) && roles.some(r => r === 'ADMIN' || r === 'ROLE_ADMIN');

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8080/categories').then(res => res.ok ? res.json() : []),
      fetch('http://localhost:8080/products').then(res => res.ok ? res.json() : [])
    ])
      .then(([categoriesData, productsData]) => {
        setCategories(categoriesData);
        setProducts(productsData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = 'https://placehold.co/400x400/f8f9fa/a3a3a3?text=No+Image';
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ background: '#f8fafc' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const dealsProducts = products.slice(0, 5);
  const homeOutdoorProducts = products.slice(5, 13);

  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%)',
        minHeight: '100vh',
        padding: '32px 0',
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    >
      <div className="container-xl">

        {/* HERO SECTION */}
        <div className="card border-0 rounded-4 mb-5 overflow-hidden glass-card">
          <div className="row g-0">

            {/* Sidebar */}
            <div className="col-lg-2 py-3 border-end border-light d-none d-lg-block">
              <ul className="list-unstyled mb-0 px-2 small">
                {categories.slice(0, 8).map(category => (
                  <li key={category.id}>
                    <Link
                      to={`/category/${category.id}`}
                      className="category-link d-flex justify-content-between align-items-center px-3 py-2 rounded-3 text-dark text-decoration-none"
                    >
                      <span className="text-truncate">{category.name}</span>
                      <i className="bi bi-chevron-right small opacity-50 ms-2"></i>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero Banner */}
            <div className="col-lg-7 p-3">
              <div className="hero-banner p-5 rounded-4 d-flex align-items-center h-100 shadow-sm">
                <div>
                  <h2 className="fw-bold text-white mb-3">Latest Electronic Collection</h2>
                  <p className="text-white-50 mb-4 fs-6">
                    Discover the newest gadgets at unbeatable prices.
                  </p>
                  <Link to="/products" className="btn btn-light rounded-pill px-4 py-2 fw-medium shadow-sm">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="col-lg-3 p-3">
              <div className="p-4 rounded-4 dark-card text-white h-100 d-flex flex-column shadow-sm">
                {isLoggedIn ? (
                  <>
                    <h5 className="fw-bold mb-3">Welcome, {username}!</h5>
                    <p className="small text-white-50 mb-4">
                      {isAdmin ? "Administrator Access Enabled." : "Track your recent orders and explore new deals."}
                    </p>
                    <Link 
                      to={isAdmin ? "/admin/products" : "/orders"} 
                      className={`btn ${isAdmin ? 'btn-warning' : 'btn-primary'} rounded-pill mt-auto fw-medium`}
                    >
                      {isAdmin ? "Admin Dashboard" : "My Orders"}
                    </Link>
                  </>
                ) : (
                  <>
                    <h5 className="fw-bold mb-3">Join ShopMatrix</h5>
                    <p className="small text-white-50 mb-4">Sign up for exclusive deals and fast checkout.</p>
                    <div className="mt-auto d-flex flex-column gap-2">
                      <Link to="/register" className="btn btn-primary rounded-pill fw-medium">
                        Register
                      </Link>
                      <Link to="/login" className="btn btn-outline-light rounded-pill fw-medium">
                        Login
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* DEALS SECTION */}
        {dealsProducts.length > 0 && (
          <div className="mb-5">
            <h5 className="fw-bold mb-3 text-dark">🔥 Deals for you</h5>
            <div className="card border-0 rounded-4 glass-card p-4 d-flex flex-row overflow-auto hide-scrollbar gap-3">
              {dealsProducts.map(product => (
                <div key={product.id} className="product-card text-center flex-shrink-0 bg-white p-3 shadow-sm border" style={{ width: '200px' }}>
                  <Link to={`/products/${product.id}`} className="text-decoration-none d-flex flex-column h-100">
                    <div className="d-flex align-items-center justify-content-center mb-3" style={{ height: '120px' }}>
                      <img
                        src={product.imageUrl}
                        onError={handleImageError}
                        alt={product.name}
                        className="img-fluid product-img mix-blend-multiply"
                      />
                    </div>
                    <h6 className="text-dark small text-truncate mb-2 fw-medium">{product.name}</h6>
                    <div className="mt-auto">
                      <span className="badge discount-badge shadow-sm">-25%</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOME PRODUCTS SECTION */}
        {homeOutdoorProducts.length > 0 && (
          <div>
            <h5 className="fw-bold mb-3 text-dark">🏡 Home & Outdoor</h5>
            <div className="card border-0 rounded-4 glass-card p-4">
              <div className="row g-4">
                {homeOutdoorProducts.map(product => (
                  <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                    <div className="product-card p-3 h-100 bg-white shadow-sm border">
                      <Link to={`/products/${product.id}`} className="text-decoration-none d-flex flex-column h-100">
                        <div className="d-flex align-items-center justify-content-center mb-3" style={{ height: '150px' }}>
                          <img
                            src={product.imageUrl}
                            onError={handleImageError}
                            alt={product.name}
                            className="img-fluid product-img mix-blend-multiply"
                          />
                        </div>
                        <h6 className="text-dark mb-2 fw-medium" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {product.name}
                        </h6>
                        <div className="fw-bold text-primary fs-5 mt-auto">
                          ₹{Math.floor(product.price).toLocaleString('en-IN')}
                        </div>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.4) !important;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
        }
        .hero-banner { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); }
        .dark-card { background: linear-gradient(135deg, #111827 0%, #1f2937 100%); border: 1px solid rgba(255,255,255,0.1); }
        .category-link { transition: all 0.2s ease; }
        .category-link:hover { background: rgba(255, 255, 255, 0.9); transform: translateX(4px); color: #4f46e5 !important; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .product-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); border-radius: 16px; border-color: rgba(0,0,0,0.05) !important; }
        .product-card:hover { transform: translateY(-6px); box-shadow: 0 14px 28px rgba(0,0,0,0.08) !important; border-color: rgba(79, 70, 229, 0.3) !important; }
        .product-img { max-height: 100%; object-fit: contain; transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .product-card:hover .product-img { transform: scale(1.08); }
        .discount-badge { background: linear-gradient(135deg, #ff4d4f, #ff7875); color: white; padding: 6px 14px; border-radius: 20px; font-weight: 600; }
        .btn { transition: all 0.2s ease; }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 6px 14px rgba(0,0,0,0.15); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}