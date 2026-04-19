import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function Layout() {
  return (
    <div className="min-h-screen bg-charcoal font-body">
      <Navbar />
      <main className="sm:pt-16 pb-20 sm:pb-6 max-w-6xl mx-auto px-4 sm:px-6">
        <Outlet />
      </main>
    </div>
  )
}
