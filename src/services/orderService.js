import api from '../lib/api'

// Customer
export const placeOrder = ()    => api.post('/orders/place')
export const getOrders  = ()    => api.get('/orders')
export const getOrder   = (id)  => api.get(`/orders/${id}`)

// Admin
export const getAllOrders      = ()            => api.get('/admin/orders')
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status`, null, { params: { value: status } })