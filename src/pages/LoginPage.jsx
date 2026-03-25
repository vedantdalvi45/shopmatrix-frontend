import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        
        // Match your backend: data.roles (array) or data.role (string)
        const userRoles = data.roles || (data.role ? [data.role] : []);
        
        // Save to persisted store
        login(data.token, data.username, userRoles);
        
        // Redirect based on role
        if (userRoles.some(r => r.includes('ADMIN'))) {
          navigate('/admin/products');
        } else {
          navigate('/');
        }
      } else {
        alert("Invalid Username or Password");
      }
    } catch (err) {
      console.error("Login Error:", err);
    }
  };

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card border-0 shadow-lg rounded-4 p-4">
            <h3 className="fw-bold mb-4 text-center">Login</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Username</label>
                <input type="text" className="form-control rounded-pill" 
                  value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-bold">Password</label>
                <input type="password" className="form-control rounded-pill" 
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold">
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}