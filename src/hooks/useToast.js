import { useState, useCallback } from 'react'

let counter = 0

export function useToast() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info') => {
    const id = ++counter
    setToasts((p) => [...p, { id, message, type }])
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((p) => p.filter((t) => t.id !== id))
  }, [])

  return { toasts, addToast, removeToast }
}