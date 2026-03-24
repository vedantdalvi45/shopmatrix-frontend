import { create } from 'zustand'

const load = () => {
  try {
    const raw = localStorage.getItem('sm_user')
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        token:    parsed.token    ?? null,
        username: parsed.username ?? null,
        roles:    Array.isArray(parsed.roles) ? parsed.roles : [],
      }
    }
  } catch { /* ignore */ }
  return { token: null, username: null, roles: [] }
}

export const useAuthStore = create((set, get) => ({
  ...load(),

  login(token, username, roles) {
    const state = { token, username, roles }
    localStorage.setItem('sm_token', token)
    localStorage.setItem('sm_user', JSON.stringify(state))
    set(state)
  },

  logout() {
    localStorage.removeItem('sm_token')
    localStorage.removeItem('sm_user')
    set({ token: null, username: null, roles: [] })
  },

  isLoggedIn: () => !!get().token,
  isAdmin:    () => get().roles.includes('ROLE_ADMIN'),
}))