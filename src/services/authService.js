import api from '../lib/api'

export const login    = (data) => api.post('/auth/login', data)
export const register = (data) => api.post('/auth/register', data)
export const getProfile    = ()     => api.get('/user/profile')
export const updateProfile = (data) => api.patch('/user/profile', data)