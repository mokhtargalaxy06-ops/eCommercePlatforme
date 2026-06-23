import { FormEvent, useState } from 'react'
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useMutation } from '@tanstack/react-query'
import { CreditCard, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { api } from '../../lib/api'
import { money } from '../../lib/format'
import { Seo } from '../../lib/seo'
import { useAuthStore } from '../../stores/authStore'
import { useCartStore } from '../../stores/cartStore'

const stripePromise = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)
  : null

type CheckoutResponse = {
  order: {
    id: number
    number: string
    total_cents: number
    currency: string
    payment_status: string
  }
  payment: {
    provider: 'stripe' | 'paypal'
    reference: string
    client_secret?: string
    approval_url?: string
    message: string
  }
}

function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const user = useAuthStore((state) => state.user)
  const { items, clear } = useCartStore()
  const total = items.reduce((sum, item) => sum + item.line_total_cents, 0)
  const [provider, setProvider] = useState<'stripe' | 'paypal'>('stripe')
  const [error, setError] = useState('')
  const [address, setAddress] = useState({
    name: user?.name ?? '',
    line1: '123 Market Street',
    city: 'San Francisco',
    postal_code: '94105',
    country: 'US',
  })
  const [paidOrder, setPaidOrder] = useState<CheckoutResponse['order'] | null>(null)

  const checkout = useMutation({
    mutationFn: async () => {
      setError('')

      for (const item of items) {
        await api.post('/cart', {
          product_id: item.product.id,
          product_variant_id: item.variant?.id ?? null,
          quantity: item.quantity,
        })
      }

      const { data } = await api.post<CheckoutResponse>('/checkout', {
        provider,
        shipping_address: address,
      })

      if (provider === 'paypal') {
        if (!data.payment.approval_url) {
          throw new Error('PayPal did not return an approval URL.')
        }

        window.location.href = data.payment.approval_url
        return null
      }

      if (!stripe || !elements || !data.payment.client_secret) {
        throw new Error('Stripe is not ready. Check VITE_STRIPE_PUBLISHABLE_KEY.')
      }

      const card = elements.getElement(CardElement)
      if (!card) {
        throw new Error('Card details are missing.')
      }

      const result = await stripe.confirmCardPayment(data.payment.client_secret, {
        payment_method: {
          card,
          billing_details: {
            name: address.name,
            email: user?.email,
            address: {
              line1: address.line1,
              city: address.city,
              postal_code: address.postal_code,
              country: address.country,
            },
          },
        },
      })

      if (result.error || result.paymentIntent?.status !== 'succeeded') {
        throw new Error(result.error?.message ?? 'Stripe payment did not succeed.')
      }

      const confirmed = await api.post<{ order: CheckoutResponse['order'] }>(`/checkout/${data.order.id}/confirm`, {
        payment_intent_id: result.paymentIntent.id,
      })

      return confirmed.data.order
    },
    onSuccess: (order) => {
      if (!order) return
      clear()
      setPaidOrder(order)
    },
    onError: (caught) => {
      setError(caught instanceof Error ? caught.message : 'Payment failed.')
    },
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    checkout.mutate()
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Checkout" />
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <h1 className="text-4xl font-black">Sign in to checkout</h1>
          <p className="mt-3 text-ink/65">Payments require a customer account so the order can be tracked.</p>
          <Button className="mt-6">
            <Link to="/signin">Sign in</Link>
          </Button>
        </div>
      </section>
    )
  }

  if (paidOrder) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Payment complete" />
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <p className="text-sm font-bold uppercase text-moss">Payment complete</p>
          <h1 className="mt-2 text-4xl font-black">Order {paidOrder.number} is paid</h1>
          <p className="mt-3 text-ink/65">Your order is now processing. Total paid: {money(paidOrder.total_cents, paidOrder.currency)}.</p>
          <Button className="mt-6">
            <Link to="/orders">View orders</Link>
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Checkout" />
      <h1 className="text-4xl font-black">Checkout</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <form onSubmit={submit} className="space-y-4 rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <label className="block text-sm font-semibold">
            Name
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={address.name} onChange={(event) => setAddress({ ...address, name: event.target.value })} required />
          </label>
          <label className="block text-sm font-semibold">
            Address line 1
            <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={address.line1} onChange={(event) => setAddress({ ...address, line1: event.target.value })} required />
          </label>
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm font-semibold">
              City
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={address.city} onChange={(event) => setAddress({ ...address, city: event.target.value })} required />
            </label>
            <label className="block text-sm font-semibold">
              Postal code
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={address.postal_code} onChange={(event) => setAddress({ ...address, postal_code: event.target.value })} required />
            </label>
            <label className="block text-sm font-semibold">
              Country
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3 uppercase" maxLength={2} value={address.country} onChange={(event) => setAddress({ ...address, country: event.target.value.toUpperCase() })} required />
            </label>
          </div>
          <div>
            <p className="text-sm font-semibold">Payment method</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <button type="button" className={`rounded-md border p-4 text-left ${provider === 'stripe' ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white'}`} onClick={() => setProvider('stripe')}>
                <CreditCard className="mb-2" size={20} />
                <span className="font-bold">Stripe card</span>
              </button>
              <button type="button" className={`rounded-md border p-4 text-left ${provider === 'paypal' ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white'}`} onClick={() => setProvider('paypal')}>
                <WalletCards className="mb-2" size={20} />
                <span className="font-bold">PayPal</span>
              </button>
            </div>
          </div>
          {provider === 'stripe' ? (
            <div className="rounded-md border border-ink/15 p-3">
              {stripePromise ? <CardElement options={{ hidePostalCode: true }} /> : <p className="text-sm font-semibold text-clay">Set VITE_STRIPE_PUBLISHABLE_KEY to enable Stripe cards.</p>}
            </div>
          ) : null}
          {error ? <p className="rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
          <Button className="w-full" disabled={checkout.isPending || items.length === 0 || (provider === 'stripe' && !stripePromise)}>
            <CreditCard className="mr-2" size={18} />
            {checkout.isPending ? 'Processing payment...' : provider === 'paypal' ? 'Continue to PayPal' : 'Pay by card'}
          </Button>
        </form>
        <aside className="h-fit rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <p className="text-sm font-bold uppercase text-moss">Order total</p>
          <p className="mt-2 text-3xl font-black">{money(total)}</p>
          <div className="mt-5 space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between gap-3 text-sm">
                <span>{item.product.name} x {item.quantity}</span>
                <span className="font-bold">{money(item.line_total_cents, item.product.currency)}</span>
              </div>
            ))}
          </div>
          {items.length === 0 ? <p className="mt-4 text-sm text-clay">Your cart is empty.</p> : null}
        </aside>
      </div>
    </section>
  )
}

export function CheckoutPage() {
  return stripePromise ? (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  ) : (
    <CheckoutForm />
  )
}
