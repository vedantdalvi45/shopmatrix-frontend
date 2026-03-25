import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [popup, setPopup] = useState({ show: false, message: '', isError: false });
  
  const addToCart = useCartStore(s => s.addToCart);

  useEffect(() => {
    fetch(`http://localhost:8080/products/${id}`)
      .then(res => res.json())
      .then(setProduct)
      .catch(err => console.error("Fetch error:", err));
  }, [id]);

  const showToast = (msg, error = false) => {
    setPopup({ show: true, message: msg, isError: error });
    setTimeout(() => setPopup(prev => ({ ...prev, show: false })), 3000);
  };

  const handleAction = async (redirectToCart = false) => {
    const res = await addToCart(product.id, qty);
    if (res.success) {
      if (redirectToCart) navigate('/cart');
      else showToast(res.message);
    } else {
      showToast(res.message, true);
    }
  };

  if (!product) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-grow text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container py-5 position-relative" style={{ background: '#f8fafc', minHeight: '100vh' }}>
      
      {/* PROFESSIONAL TOAST NOTIFICATION */}
      <div className={`toast-container position-fixed top-0 end-0 p-3`} style={{ zIndex: 1100 }}>
        <div className={`toast ${popup.show ? 'show' : 'hide'} align-items-center text-white ${popup.isError ? 'bg-danger' : 'bg-dark'} border-0 shadow-lg`}>
          <div className="d-flex p-2">
            <div className="toast-body fw-bold">
              <i className={`bi ${popup.isError ? 'bi-x-circle-fill' : 'bi-check-circle-fill'} me-2`}></i>
              {popup.message}
            </div>
            <button type="button" className="btn-close btn-close-white m-auto me-2" onClick={() => setPopup({ ...popup, show: false })}></button>
          </div>
        </div>
      </div>

      <nav className="mb-4 small">
        <Link to="/" className="text-decoration-none text-muted">Home</Link> / 
        <Link to="/products" className="text-decoration-none text-muted mx-1">Products</Link> / 
        <span className="text-primary fw-bold">{product.name}</span>
      </nav>

      <div className="row g-5">
        {/* COLUMN 1: IMAGE GALLERY */}
        <div className="col-lg-5">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white sticky-top" style={{ top: '100px' }}>
            <img 
              src={product.imageUrl} 
              className="img-fluid mix-blend-multiply transition-zoom" 
              style={{ maxHeight: '450px', objectFit: 'contain' }} 
              alt={product.name} 
            />
          </div>
        </div>

        {/* COLUMN 2: PRODUCT INFO */}
        <div className="col-lg-4">
          <h1 className="fw-bolder text-dark mb-2 fs-2">{product.name}</h1>
          <div className="d-flex align-items-center mb-3">
            <div className="text-warning small me-2">
              {[...Array(5)].map((_, i) => <i key={i} className={`bi bi-star${i < 4 ? '-fill' : '-half'}`}></i>)}
            </div>
            <span className="text-muted small border-start ps-2">1.2k+ Ratings</span>
          </div>

          <hr className="opacity-10" />

          <div className="mb-4">
            <div className="text-danger fw-bold small mb-1">Limited Time Deal</div>
            <div className="d-flex align-items-baseline">
              <span className="fs-1 fw-bold text-dark">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-muted text-decoration-line-through ms-3">₹{(product.price * 1.25).toLocaleString()}</span>
            </div>
            <p className="text-success small fw-bold mt-1">Inclusive of all taxes</p>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold mb-2">Description</h6>
            <p className="text-secondary small lh-lg">{product.description}</p>
          </div>

          <div className="d-flex gap-4 border-top pt-4">
            <div className="text-center">
              <i className="bi bi-truck fs-4 text-primary"></i>
              <p className="tiny-text mt-1 mb-0">Free Delivery</p>
            </div>
            <div className="col-divider"></div>
            <div className="text-center">
              <i className="bi bi-shield-check fs-4 text-primary"></i>
              <p className="tiny-text mt-1 mb-0">Secure Transaction</p>
            </div>
          </div>
        </div>

        {/* COLUMN 3: BUY BOX (ALIBABA/AMAZON STYLE) */}
        <div className="col-lg-3">
          <div className="card border rounded-4 p-4 shadow-sm bg-white sticky-top" style={{ top: '100px', borderColor: '#e2e8f0' }}>
            <h4 className="fw-bold mb-3">₹{product.price.toLocaleString('en-IN')}</h4>
            <p className="text-success small mb-4">In stock. Ready to ship.</p>
            
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted">Select Quantity</label>
              <select className="form-select bg-light border-0" value={qty} onChange={(e) => setQty(e.target.value)}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            <div className="d-grid gap-3">
              <button 
                onClick={() => handleAction(false)} 
                className="btn btn-primary py-2 rounded-pill fw-bold shadow-sm action-btn add-to-cart"
              >
                Add to Cart
              </button>
              <button 
                onClick={() => handleAction(true)} 
                className="btn btn-warning py-2 rounded-pill fw-bold shadow-sm action-btn buy-now"
              >
                Buy Now
              </button>
            </div>

            <div className="mt-4 small text-muted text-center border-top pt-3">
              <i className="bi bi-lock-fill me-1"></i> 100% Secure Transaction
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .tiny-text { font-size: 0.65rem; font-weight: 700; color: #64748b; text-transform: uppercase; }
        .col-divider { width: 1px; background: #e2e8f0; height: 40px; margin-top: 5px; }
        .add-to-cart { background: #007185; border: none; }
        .add-to-cart:hover { background: #005a6a; }
        .buy-now { background: #ffa41c; border: none; color: #000; }
        .buy-now:hover { background: #fa8900; }
        .action-btn { transition: all 0.2s ease; font-size: 0.9rem; }
        .action-btn:hover { transform: scale(1.02); }
        .transition-zoom { transition: transform 0.5s ease; cursor: crosshair; }
        .transition-zoom:hover { transform: scale(1.1); }
        .toast { transition: opacity 0.4s ease, transform 0.4s ease; transform: translateX(0); }
        .toast.hide { transform: translateX(100%); opacity: 0; }
      `}</style>
    </div>
  );
}