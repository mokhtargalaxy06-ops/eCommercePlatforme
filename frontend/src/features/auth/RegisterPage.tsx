import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Seo } from '../../lib/seo'
import { useAuthStore } from '../../stores/authStore'
import { getAuthError } from './AuthFormError'

export function RegisterPage() {
  const navigate = useNavigate()
  const register = useAuthStore((state) => state.register)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await register(form)
      navigate('/account')
    } catch (caught) {
      setError(getAuthError(caught))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto grid min-h-[72vh] max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
      <Seo title="Register" />
      <div>
        <p className="text-sm font-bold uppercase text-moss">Join Northline</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Create your customer account</h1>
        <p className="mt-4 max-w-xl text-ink/65">Register to keep carts synced, save products, and track every order from checkout to delivery.</p>
      </div>
      <form onSubmit={submit} className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold sm:col-span-2">
            Name
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={form.name} onChange={(event) => update('name', event.target.value)} required />
          </label>
          <label className="block text-sm font-semibold sm:col-span-2">
            Email
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} required />
          </label>
          <label className="block text-sm font-semibold sm:col-span-2">
            Phone
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={form.phone} onChange={(event) => update('phone', event.target.value)} />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="password" value={form.password} onChange={(event) => update('password', event.target.value)} required />
          </label>
          <label className="block text-sm font-semibold">
            Confirm
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="password" value={form.password_confirmation} onChange={(event) => update('password_confirmation', event.target.value)} required />
          </label>
        </div>
        {error ? <p className="mt-4 rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
        <Button className="mt-5 w-full" disabled={isSubmitting}>
          <UserPlus className="mr-2" size={18} />
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </Button>
        <p className="mt-4 text-center text-sm text-ink/60">
          Already registered?{' '}
          <Link className="font-bold text-ink underline" to="/signin">
            Sign in
          </Link>
        </p>
      </form>
    </section>
  )
}
