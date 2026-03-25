import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function CartPage() {
  const { cart, loading, fetchCart, removeFromCart, placeOrder } = useCartStore();
  const navigate = useNavigate();
  const [popup, setPopup] = useState({ show: false, message: '', isError: false });

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleOrderNow = async () => {
    const res = await placeOrder();
    setPopup({ show: true, message: res.message, isError: !res.success });
    
    if (res.success) {
      // Redirect to orders page after showing success message
      setTimeout(() => navigate('/orders'), 2000);
    } else {
      setTimeout(() => setPopup({ ...popup, show: false }), 3000);
    }
  };

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-primary"></div></div>;

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container py-5 text-center mt-5">
        <div className="card border-0 rounded-4 shadow-sm p-5 bg-white">
          <i className="bi bi-cart-x display-1 text-muted mb-4"></i>
          <h2 className="fw-bold text-dark">Your cart is empty</h2>
          <Link to="/products" className="btn btn-primary rounded-pill px-5 py-2 fw-bold mt-3 shadow-sm">
            Discover Products
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container py-5" style={{ background: '#f8fafc', minHeight: '100vh' }}>
      
      {/* TOAST POPUP FOR ORDER STATUS */}
      <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1100 }}>
        <div className={`toast ${popup.show ? 'show' : 'hide'} align-items-center text-white ${popup.isError ? 'bg-danger' : 'bg-success'} border-0 shadow-lg`}>
          <div className="d-flex p-2">
            <div className="toast-body fw-bold">
              <i className={`bi ${popup.isError ? 'bi-exclamation-circle' : 'bi-check-circle'} me-2`}></i>
              {popup.message}
            </div>
          </div>
        </div>
      </div>

      <h2 className="fw-bold mb-5 text-dark">Shopping Cart <span className="text-muted fs-5">({cart.items.length} items)</span></h2>

      <div className="row g-4">
        {/* LEFT: ITEMS LIST */}
        <div className="col-lg-8">
          <div className="card border-0 rounded-4 shadow-sm bg-white overflow-hidden">
            <div className="table-responsive">
              <table className="table table-borderless align-middle mb-0">
                <thead className="bg-light text-uppercase small fw-bold text-muted">
                  <tr>
                    <th className="ps-4 py-3">Product</th>
                    <th className="py-3 text-center">Quantity</th>
                    <th className="py-3 text-end pe-4">Total Price</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => (
                    <tr key={item.productId} className="border-top border-light">
                      <td className="ps-4 py-4">
                        <div className="d-flex align-items-center">
                          <div className="rounded-3 bg-light p-2 me-3" style={{ width: '80px', height: '80px' }}>
                            <img src={item.imageUrl} alt={item.productName} className="w-100 h-100 object-fit-contain mix-blend-multiply" />
                          </div>
                          <div>
                            <h6 className="fw-bold mb-1">{item.productName}</h6>
                            <button 
                              onClick={() => removeFromCart(item.productId)}
                              className="btn btn-link btn-sm text-danger p-0 text-decoration-none small"
                            >
                              <i className="bi bi-trash3 me-1"></i> Remove
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-center fw-bold">{item.quantity}</td>
                      <td className="py-4 text-end pe-4">
                        <div className="fw-bold text-primary fs-5">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT: SUMMARY CARD */}
        <div className="col-lg-4">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white sticky-top" style={{ top: '100px' }}>
            <h5 className="fw-bold mb-4 border-bottom pb-3">Order Summary</h5>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal</span>
              <span className="fw-bold">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Shipping</span>
              <span className="text-success fw-bold">FREE</span>
            </div>
            <hr className="my-4 opacity-10" />
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-bold fs-5">Total Payable</span>
              <span className="fw-bold text-primary fs-3">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            
            {/* ENABLED ORDER NOW BUTTON */}
            <button 
              onClick={handleOrderNow} 
              className="btn btn-primary w-100 rounded-pill py-3 fw-bold shadow-sm mb-3"
            >
              Order Now
            </button>
            
            <div className="text-center small text-muted">
              <i className="bi bi-shield-lock-fill me-1"></i> Secure Transaction by ShopMatrix
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .btn-primary { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); border: none; }
        .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
        .object-fit-contain { object-fit: contain; }
        .toast { transition: opacity 0.4s ease; }
      `}</style>
    </div>
  );
}