const config = {
  PENDING:   { icon: 'bi-clock',           label: 'Pending'   },
  SHIPPED:   { icon: 'bi-truck',           label: 'Shipped'   },
  DELIVERED: { icon: 'bi-check-circle-fill', label: 'Delivered' },
}

export default function OrderStatusBadge({ status }) {
  const { icon, label } = config[status] || { icon: 'bi-question', label: status }
  return (
    <span className={`badge badge-${status} d-inline-flex align-items-center gap-1`}>
      <i className={`bi ${icon}`} />
      {label}
    </span>
  )
}