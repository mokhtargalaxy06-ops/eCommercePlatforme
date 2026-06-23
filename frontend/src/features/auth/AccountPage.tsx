import { LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Seo } from '../../lib/seo'
import { useAuthStore } from '../../stores/authStore'

export function AccountPage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = async () => {
    await logout()
    navigate('/signin')
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Account" />
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <p className="text-sm font-bold uppercase text-moss">Customer area</p>
          <h1 className="mt-2 text-4xl font-black">Sign in to continue</h1>
          <p className="mt-3 max-w-2xl text-ink/65">Access your profile, saved addresses, wishlist, checkout, and order history.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button>
              <Link to="/signin">Sign in</Link>
            </Button>
            <Button variant="secondary">
              <Link to="/register">Register</Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Account" />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-sm font-bold uppercase text-moss">Customer area</p>
          <h1 className="mt-2 text-4xl font-black">Hi, {user.name}</h1>
          <p className="mt-3 max-w-2xl text-ink/65">You are signed in as {user.email}. Profile, saved addresses, wishlist, and order history are ready to build from this account state.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button>
              <Link to="/orders">View orders</Link>
            </Button>
            <Button variant="secondary">
              <Link to="/wishlist">Open wishlist</Link>
            </Button>
            <Button variant="secondary" onClick={handleLogout}>
              <LogOut className="mr-2" size={18} />
              Log out
            </Button>
          </div>
        </div>
        <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <UserRound size={26} className="text-clay" />
          <p className="mt-4 font-black">{user.name}</p>
          <p className="mt-1 text-sm text-ink/60">{user.email}</p>
          <div className="mt-5 flex items-center gap-2 rounded-md bg-moss/10 p-3 text-sm font-semibold text-moss">
            <ShieldCheck size={18} />
            {user.roles?.map((role) => role.name).join(', ') || 'Customer'} role active
          </div>
        </aside>
      </div>
    </section>
  )
}
