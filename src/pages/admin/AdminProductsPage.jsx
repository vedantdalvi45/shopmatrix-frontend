import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { useAuthStore } from '../../store/authStore';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const token = useAuthStore(s => s.token);

  const fetchProducts = () => {
    fetch('http://localhost:8080/products').then(res => res.json()).then(setProducts);
  };

  useEffect(() => { fetchProducts(); }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const res = await fetch(`http://localhost:8080/admin/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) fetchProducts();
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container-fluid px-lg-5">
        <div className="row g-4">
          <div className="col-lg-3"><AdminSidebar /></div>
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                <h4 className="fw-bold mb-0 text-dark">Product Catalog</h4>
                <button className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm">
                  <i className="bi bi-plus-lg me-2"></i>Add Product
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="bg-light small text-uppercase text-muted fw-bold">
                    <tr>
                      <th className="ps-4">Item Details</th>
                      <th>Category</th>
                      <th>Stock</th>
                      <th>Price</th>
                      <th className="text-end pe-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id}>
                        <td className="ps-4 py-3">
                          <div className="d-flex align-items-center">
                            <div className="rounded bg-light p-1 me-3" style={{width: '50px', height: '50px'}}>
                              <img src={p.imageUrl} className="w-100 h-100 object-fit-contain" alt="" />
                            </div>
                            <div>
                              <div className="fw-bold text-dark">{p.name}</div>
                              <div className="small text-muted">ID: {p.id.slice(-6)}</div>
                            </div>
                          </div>
                        </td>
                        <td><span className="badge bg-light text-dark border">{p.categoryName || 'General'}</span></td>
                        <td>
                          <div className={`fw-bold ${p.stock < 10 ? 'text-danger' : 'text-success'}`}>
                            {p.stock} units
                          </div>
                        </td>
                        <td className="fw-bold text-primary">₹{p.price.toLocaleString('en-IN')}</td>
                        <td className="text-end pe-4">
                          <button className="btn btn-sm btn-outline-dark border-0 me-2"><i className="bi bi-pencil-square"></i></button>
                          <button onClick={() => deleteProduct(p.id)} className="btn btn-sm btn-outline-danger border-0"><i className="bi bi-trash3"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}