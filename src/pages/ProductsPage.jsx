import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Sort State
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  
  const searchRef = useRef(null); // To detect clicks outside the search box
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8080/products').then(res => res.json()),
      fetch('http://localhost:8080/categories').then(res => res.json())
    ])
    .then(([productsData, categoriesData]) => {
      setProducts(productsData);
      setCategories(categoriesData);
      setLoading(false);
    })
    .catch(err => {
      console.error("API Error:", err);
      setLoading(false);
    });

    // Close suggestions when clicking outside
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter Logic for Main Grid
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (sortBy === "low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "high") result.sort((a, b) => b.price - a.price);
    return result;
  }, [products, searchQuery, sortBy]);

  // Logic for Search Suggestions (Top 5 matches)
  const suggestions = useMemo(() => {
    if (searchQuery.length < 2) return [];
    return products
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5);
  }, [products, searchQuery]);

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div style={{ backgroundColor: '#f4f7f9', minHeight: '100vh' }}>
      <div className="container-xl py-4">
        
        {/* TOP BAR WITH SEARCH SUGGESTIONS */}
        <div className="card border-0 shadow-sm rounded-4 p-3 mb-4">
          <div className="row g-3 align-items-center">
            
            <div className="col-md-7 position-relative" ref={searchRef}>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input 
                  type="text" 
                  className="form-control border-start-0 rounded-end-pill py-2 shadow-none" 
                  placeholder="What are you looking for?" 
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                />
              </div>

              {/* FLOATING SUGGESTIONS DROPDOWN */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="position-absolute w-100 bg-white shadow-lg rounded-4 mt-2 overflow-hidden border border-light" style={{ zIndex: 1050 }}>
                  {suggestions.map(item => (
                    <Link 
                      key={item.id} 
                      to={`/products/${item.id}`}
                      className="d-flex align-items-center p-3 text-decoration-none hover-suggestion border-bottom border-light"
                      onClick={() => setShowSuggestions(false)}
                    >
                      <img src={item.imageUrl} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain' }} className="me-3" />
                      <div className="flex-grow-1">
                        <div className="text-dark fw-medium small">{item.name}</div>
                        <div className="text-primary tiny fw-bold">₹{item.price.toLocaleString()}</div>
                      </div>
                      <i className="bi bi-arrow-up-left text-muted opacity-50"></i>
                    </Link>
                  ))}
                  <div className="p-2 bg-light text-center">
                    <button className="btn btn-link btn-sm text-decoration-none small py-0" onClick={() => setShowSuggestions(false)}>
                      See all results for "{searchQuery}"
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="col-md-5 d-flex justify-content-md-end gap-2">
              <select className="form-select border-light bg-light rounded-pill px-3 py-2 w-auto shadow-none small" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>

          </div>
        </div>

        {/* Product Grid (Same as before) */}
        <div className="row g-4">
          <div className="col-lg-3 d-none d-lg-block">
             {/* Sidebar Content */}
             <div className="card border-0 shadow-sm rounded-4 p-4">
                <h6 className="fw-bold mb-3">Departments</h6>
                {categories.map(cat => (
                  <Link key={cat.id} to={`/category/${cat.id}`} className="d-block text-decoration-none text-secondary mb-2 small hover-blue">{cat.name}</Link>
                ))}
             </div>
          </div>
          <div className="col-lg-9">
            <div className="row row-cols-1 row-cols-md-3 g-4">
              {filteredAndSortedProducts.map(p => (
                <div key={p.id} className="col">
                   <div className="card h-100 border-0 rounded-4 shadow-sm hover-up overflow-hidden">
                     <Link to={`/products/${p.id}`} className="p-3 text-center bg-white d-block">
                        <img src={p.imageUrl} alt={p.name} className="img-fluid" style={{ height: '180px', objectFit: 'contain' }} />
                     </Link>
                     <div className="card-body p-4 bg-white">
                        <h6 className="fw-bold text-dark text-truncate">{p.name}</h6>
                        <div className="text-primary fw-bold fs-5 mb-3">₹{p.price.toLocaleString()}</div>
                        <button onClick={() => addToCart(p.id)} className="btn btn-outline-primary rounded-pill w-100 btn-sm">Add to Cart</button>
                     </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-suggestion:hover { background-color: #f8fafc; }
        .tiny { font-size: 0.75rem; }
        .hover-up:hover { transform: translateY(-5px); transition: 0.3s; box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important; }
        .hover-blue:hover { color: #4f46e5 !important; padding-left: 5px; transition: 0.2s; }
      `}</style>
    </div>
  );
}