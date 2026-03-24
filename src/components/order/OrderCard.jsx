import { useState } from 'react'
import OrderStatusBadge from './OrderStatusBadge'

export default function OrderCard({ order }) {
  const [open, setOpen] = useState(false)
  const id = `order-${order.id}`

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div
        className="card-body d-flex flex-wrap align-items-center gap-3 cursor-pointer"
        style={{ cursor: 'pointer' }}
        onClick={() => setOpen((v) => !v)}
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
      >
        <div className="flex-grow-1">
          <small className="text-muted d-block">Order ID</small>
          <span className="fw-semibold font-monospace small">{order.id}</span>
        </div>
        <div>
          <small className="text-muted d-block">Date</small>
          <span className="small">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        <div>
          <small className="text-muted d-block">Total</small>
          <span className="fw-bold text-primary">₹{order.total.toLocaleString()}</span>
        </div>
        <OrderStatusBadge status={order.status} />
        <i className={`bi bi-chevron-${open ? 'up' : 'down'} text-muted`} />
      </div>

      <div className={`collapse ${open ? 'show' : ''}`} id={id}>
        <div className="card-body border-top pt-3">
          <h6 className="mb-3 small text-muted text-uppercase">Items</h6>
          {order.items.map((item, idx) => (
            <div key={idx} className="d-flex justify-content-between align-items-center py-2 border-bottom">
              <div>
                <span className="fw-semibold small">{item.productName}</span>
                <small className="text-muted d-block">Qty: {item.quantity}</small>
              </div>
              <span className="small fw-bold">₹{(item.priceAtPurchase * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}