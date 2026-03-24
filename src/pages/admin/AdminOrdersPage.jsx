import { useEffect, useState } from 'react'
import { getAllOrders } from '../../services/orderService'
import OrderStatusBadge from '../../components/order/OrderStatusBadge'
import OrderStatusSelect from '../../components/admin/OrderStatusSelect'
import Spinner from '../../components/ui/Spinner'

export default function AdminOrdersPage() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('ALL')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    getAllOrders()
      .then(({ data }) =>
        setOrders(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
      )
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  const handleUpdated = (updated) => {
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)))
  }

  const statuses = ['ALL', 'PENDING', 'SHIPPED', 'DELIVERED']
  const filtered = filter === 'ALL' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <h4 className="fw-bold mb-0">
          <i className="bi bi-receipt me-2 text-primary" />All Orders
          <span className="text-muted fw-normal fs-6 ms-2">({filtered.length})</span>
        </h4>
        <div className="d-flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Spinner fullPage />
      ) : filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-inbox display-3" />
          <p className="mt-3">No orders found.</p>
        </div>
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="small text-muted fw-semibold">Order ID</th>
                  <th className="small text-muted fw-semibold">Date</th>
                  <th className="small text-muted fw-semibold">Items</th>
                  <th className="small text-muted fw-semibold">Total</th>
                  <th className="small text-muted fw-semibold">Status</th>
                  <th className="small text-muted fw-semibold">Update</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <>
                    <tr
                      key={order.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                    >
                      <td>
                        <code className="small text-secondary">
                          {order.id.slice(0, 8)}…
                        </code>
                      </td>
                      <td className="small">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </td>
                      <td className="small">{order.items.length} item(s)</td>
                      <td className="fw-bold text-primary small">
                        ₹{order.total.toLocaleString()}
                      </td>
                      <td><OrderStatusBadge status={order.status} /></td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <OrderStatusSelect order={order} onUpdated={handleUpdated} />
                      </td>
                      <td>
                        <i className={`bi bi-chevron-${expanded === order.id ? 'up' : 'down'} text-muted`} />
                      </td>
                    </tr>
                    {expanded === order.id && (
                      <tr key={order.id + '-detail'} className="table-light">
                        <td colSpan={7} className="px-4 py-3">
                          <div className="small fw-semibold text-muted mb-2 text-uppercase">Items</div>
                          {order.items.map((item, i) => (
                            <div key={i} className="d-flex justify-content-between border-bottom py-1 small">
                              <span>{item.productName} × {item.quantity}</span>
                              <span className="fw-semibold">
                                ₹{(item.priceAtPurchase * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}