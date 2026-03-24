import { useState } from 'react'
import { updateOrderStatus } from '../../services/orderService'
import { ToastContext } from '../layout/Layout'

const STATUSES = ['PENDING', 'SHIPPED', 'DELIVERED']

export default function OrderStatusSelect({ order, onUpdated }) {
  const [saving, setSaving] = useState(false)

  const handleChange = async (e) => {
    const status = e.target.value
    setSaving(true)
    try {
      const { data } = await updateOrderStatus(order.id, status)
      onUpdated(data)
      ToastContext.addToast(`Order status updated to ${status}`, 'success')
    } catch {
      ToastContext.addToast('Failed to update status', 'danger')
    } finally {
      setSaving(false)
    }
  }

  return (
    <select
      className="form-select form-select-sm"
      value={order.status}
      onChange={handleChange}
      disabled={saving}
      style={{ width: 130 }}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  )
}