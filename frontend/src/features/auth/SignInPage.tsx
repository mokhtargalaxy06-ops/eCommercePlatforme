import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Seo } from '../../lib/seo'
import { useAuthStore } from '../../stores/authStore'
import { getAuthError } from './AuthFormError'

export function SignInPage() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login({ email, password })
      navigate('/account')
    } catch (caught) {
      setError(getAuthError(caught))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto grid min-h-[72vh] max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_440px] lg:px-8">
      <Seo title="Sign in" />
      <div>
        <p className="text-sm font-bold uppercase text-moss">Welcome back</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Sign in to your account</h1>
        <p className="mt-4 max-w-xl text-ink/65">Use your customer account to access saved carts, wishlist items, checkout, and order tracking.</p>
      </div>
      <form onSubmit={submit} className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
        <div className="space-y-4">
          <label className="block text-sm font-semibold">
            Email
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
        </div>
        {error ? <p className="mt-4 rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
        <Button className="mt-5 w-full" disabled={isSubmitting}>
          <LogIn className="mr-2" size={18} />
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </Button>
        <p className="mt-4 text-center text-sm text-ink/60">
          No account yet?{' '}
          <Link className="font-bold text-ink underline" to="/register">
            Create one
          </Link>
        </p>
        <button
          type="button"
          className="mt-3 w-full rounded-md border border-ink/10 bg-moss/10 px-3 py-2 text-sm font-bold text-moss"
          onClick={() => {
            setEmail('admin@example.com')
            setPassword('password')
          }}
        >
          Use admin demo login
        </button>
      </form>
    </section>
  )
}
