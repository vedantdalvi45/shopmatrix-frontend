import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import ToastContainer from '../ui/ToastContainer'
import { useToast } from '../../hooks/useToast'

export const ToastContext = { addToast: null }

export default function Layout() {
  const { toasts, addToast, removeToast } = useToast()

  // expose addToast globally so any component can call it
  ToastContext.addToast = addToast

  return (
    <>
      <Navbar />
      <main className="container py-4 page-enter">
        <Outlet />
      </main>
      <footer className="border-top py-3 mt-5 bg-white">
        <div className="container text-center text-muted small">
          &copy; {new Date().getFullYear()} ShopMatrix &mdash; All rights reserved.
        </div>
      </footer>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}