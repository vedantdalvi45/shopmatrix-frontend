import api from '../lib/api'

// Public
export const getProducts          = ()           => api.get('/products')
export const getProduct           = (id)         => api.get(`/products/${id}`)
export const getProductsByCategory= (catId)      => api.get(`/products/category/${catId}`)
export const getCategories        = ()           => api.get('/categories')

// Admin – Products
export const createProduct  = (data)      => api.post('/admin/products', data)
export const updateProduct  = (id, data)  => api.put(`/admin/products/${id}`, data)
export const patchProduct   = (id, data)  => api.patch(`/admin/products/${id}`, data)
export const deleteProduct  = (id)        => api.delete(`/admin/products/${id}`)

// Admin – Categories
export const createCategory = (data)      => api.post('/admin/categories', data)
export const updateCategory = (id, data)  => api.put(`/admin/categories/${id}`, data)
export const deleteCategory = (id)        => api.delete(`/admin/categories/${id}`)