import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { useAuthStore } from '../../store/authStore';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const token = useAuthStore(s => s.token);

  const fetchOrders = () => {
    fetch('http://localhost:8080/admin/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()).then(setOrders);
  };

  useEffect(() => { fetchOrders(); }, [token]);

  const updateStatus = async (id, status) => {
    const res = await fetch(`http://localhost:8080/admin/orders/${id}/status?value=${status}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) fetchOrders();
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container-fluid px-lg-5">
        <div className="row g-4">
          <div className="col-lg-3"><AdminSidebar /></div>
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h4 className="fw-bold mb-4 text-dark">Customer Orders</h4>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="bg-light small text-uppercase text-muted fw-bold">
                    <tr>
                      <th className="ps-4">Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th className="text-end pe-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td className="ps-4 fw-medium text-muted">#{o.id.slice(-8)}</td>
                        <td><div className="fw-bold">{o.username}</div></td>
                        <td className="fw-bold text-primary">₹{o.totalAmount.toLocaleString()}</td>
                        <td>
                          <span className={`badge rounded-pill px-3 py-2 ${
                            o.status === 'DELIVERED' ? 'bg-success-subtle text-success' : 
                            o.status === 'SHIPPED' ? 'bg-info-subtle text-info' : 'bg-warning-subtle text-warning'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="text-end pe-4">
                          <select 
                            className="form-select form-select-sm w-auto d-inline-block border-light bg-light"
                            value={o.status}
                            onChange={(e) => updateStatus(o.id, e.target.value)}
                          >
                            <option value="PENDING">Pending</option>
                            <option value="SHIPPED">Shipped</option>
                            <option value="DELIVERED">Delivered</option>
                          </select>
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