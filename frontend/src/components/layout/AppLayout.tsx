import { Heart, LayoutDashboard, Search, ShoppingBag, User } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useCartStore } from '../../stores/cartStore'

const navItems = [
  { to: '/', label: 'Shop' },
  { to: '/orders', label: 'Orders' },
  { to: '/admin', label: 'Admin' },
]

export function AppLayout() {
  const count = useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0))
  const user = useAuthStore((state) => state.user)

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-black tracking-normal">
            Northline
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-semibold ${isActive ? 'bg-ink text-white' : 'text-ink/70 hover:bg-ink/5'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-md border border-ink/10 bg-white" aria-label="Search">
              <Search size={18} />
            </button>
            <Link className="grid h-10 w-10 place-items-center rounded-md border border-ink/10 bg-white" to="/wishlist" aria-label="Wishlist">
              <Heart size={18} />
            </Link>
            <Link className="relative grid h-10 w-10 place-items-center rounded-md border border-ink/10 bg-white" to="/cart" aria-label="Cart">
              <ShoppingBag size={18} />
              {count > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-clay px-1 text-xs font-bold text-white">
                  {count}
                </span>
              ) : null}
            </Link>
            {user ? null : (
              <>
                <Link className="hidden rounded-md border border-ink/10 bg-white px-3 py-2 text-sm font-bold sm:block" to="/signin">
                  Sign in
                </Link>
                <Link className="hidden rounded-md bg-ink px-3 py-2 text-sm font-bold text-white sm:block" to="/register">
                  Register
                </Link>
              </>
            )}
            <Link className="grid h-10 w-10 place-items-center rounded-md border border-ink/10 bg-white" to="/account" aria-label={user ? `Account for ${user.name}` : 'Account'}>
              <User size={18} />
            </Link>
            <Link className="hidden h-10 w-10 place-items-center rounded-md border border-ink/10 bg-white sm:grid" to="/admin" aria-label="Dashboard">
              <LayoutDashboard size={18} />
            </Link>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
