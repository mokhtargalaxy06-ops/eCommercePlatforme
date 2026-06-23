import { PackageCheck } from 'lucide-react'
import { Seo } from '../../lib/seo'

export function OrdersPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Orders" />
      <h1 className="text-4xl font-black">Orders</h1>
      <div className="mt-6 rounded-lg border border-ink/10 bg-white p-6">
        <PackageCheck size={28} className="text-moss" />
        <p className="mt-3 font-black">Order tracking is ready for the API.</p>
        <p className="mt-1 text-ink/60">Statuses follow Pending, Processing, Shipped, and Delivered.</p>
      </div>
    </section>
  )
}
