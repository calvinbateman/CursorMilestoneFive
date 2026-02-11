import { Outlet } from 'react-router-dom'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Home, MessageCircle, FileText, RefreshCw, Menu } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/app/home', label: 'Home', icon: Home },
  { to: '/app/chat', label: 'Chat', icon: MessageCircle },
  { to: '/app/report', label: 'Report', icon: FileText },
  { to: '/app/update-finances', label: 'Update finances', icon: RefreshCw },
]

export function LayoutShell() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-neutral-200/80 shadow-soft">
        <div className="container-default flex h-14 items-center justify-between gap-4">
          <Link to="/app/home" className="flex items-center gap-2 text-neutral-700 hover:text-neutral-900">
            <Home className="w-5 h-5 shrink-0" aria-hidden />
            <span className="font-medium text-sm hidden sm:inline">Home</span>
          </Link>
          <Logo size="sm" linkTo="/app/home" className="absolute left-1/2 -translate-x-1/2" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-600 sm:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
          <nav className="hidden sm:flex items-center gap-1" aria-label="Main">
            {navItems.slice(1).map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === to
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                )}
              >
                <Icon className="w-4 h-4" aria-hidden />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-neutral-200 bg-white px-4 py-3 flex flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium',
                  location.pathname === to ? 'bg-primary-50 text-primary-700' : 'text-neutral-700'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>
      <main className="flex-1 container-default py-6 sm:py-8">
        <Outlet />
      </main>
      <footer className="border-t border-neutral-200 bg-white py-3">
        <div className="container-default flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-neutral-500">
          <Link to="/app/privacy" className="hover:text-primary-600 hover:underline">
            Privacy & data
          </Link>
        </div>
      </footer>
    </div>
  )
}
