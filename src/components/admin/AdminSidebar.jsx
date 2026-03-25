import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const menu = [
    { path: "/admin/products", icon: "bi-box-seam", label: "Products" },
    { path: "/admin/categories", icon: "bi-tags", label: "Categories" },
    { path: "/admin/orders", icon: "bi-receipt-cutoff", label: "All Orders" },
  ];

  return (
    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
      <div className="px-3 py-3 mb-4 border-bottom">
        <h5 className="fw-bold mb-0 text-primary"><i className="bi bi-shield-lock-fill me-2"></i>Admin</h5>
      </div>
      <div className="nav flex-column nav-pills gap-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-link d-flex align-items-center py-3 px-3 rounded-3 transition-all ${
                isActive ? "bg-primary text-white shadow" : "text-secondary hover-bg-light"
              }`
            }
          >
            <i className={`bi ${item.icon} fs-5 me-3`}></i>
            <span className="fw-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
      <style>{`
        .transition-all { transition: all 0.2s ease; }
        .hover-bg-light:hover { background-color: #f8fafc; color: #4f46e5; }
      `}</style>
    </div>
  );
}