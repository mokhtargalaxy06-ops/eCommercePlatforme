import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { api } from '../../lib/api'
import { Seo } from '../../lib/seo'

export function PayPalReturnPage() {
  const [params] = useSearchParams()
  const [state, setState] = useState<'loading' | 'paid' | 'error'>('loading')

  useEffect(() => {
    const orderId = params.get('order_id')
    const paypalOrderId = params.get('token')

    if (!orderId || !paypalOrderId) {
      setState('error')
      return
    }

    api
      .post(`/checkout/${orderId}/confirm`, { paypal_order_id: paypalOrderId })
      .then(() => setState('paid'))
      .catch(() => setState('error'))
  }, [params])

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="PayPal payment" />
      <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
        {state === 'loading' ? <h1 className="text-4xl font-black">Capturing PayPal payment...</h1> : null}
        {state === 'paid' ? (
          <>
            <p className="text-sm font-bold uppercase text-moss">Payment complete</p>
            <h1 className="mt-2 text-4xl font-black">PayPal payment captured</h1>
            <Button className="mt-6">
              <Link to="/orders">View orders</Link>
            </Button>
          </>
        ) : null}
        {state === 'error' ? (
          <>
            <h1 className="text-4xl font-black">PayPal payment failed</h1>
            <p className="mt-3 text-ink/65">The PayPal order could not be captured. Please try checkout again.</p>
            <Button className="mt-6">
              <Link to="/checkout">Back to checkout</Link>
            </Button>
          </>
        ) : null}
      </div>
    </section>
  )
}
