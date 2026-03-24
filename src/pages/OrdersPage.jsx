import { useEffect, useState } from 'react'
import { getOrders } from '../services/orderService'
import OrderCard from '../components/order/OrderCard'
import Spinner from '../components/ui/Spinner'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getOrders()
      .then(({ data }) => setOrders(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner fullPage />

  return (
    <div className="page-enter">
      <h4 className="fw-bold mb-4">
        <i className="bi bi-receipt me-2 text-primary" />My Orders
      </h4>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-inbox display-3 text-muted" />
          <p className="text-muted mt-3">You haven't placed any orders yet.</p>
        </div>
      ) : (
        orders.map((order) => <OrderCard key={order.id} order={order} />)
      )}
    </div>
  )
}