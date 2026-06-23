import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { money } from '../../lib/format'
import { Seo } from '../../lib/seo'
import { useCartStore } from '../../stores/cartStore'

export function CartPage() {
  const { items, remove } = useCartStore()
  const total = items.reduce((sum, item) => sum + item.line_total_cents, 0)

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Cart" />
      <h1 className="text-4xl font-black">Shopping Cart</h1>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="grid gap-4 rounded-lg border border-ink/10 bg-white p-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
            <div>
              <p className="font-black">{item.product.name}</p>
              <p className="text-sm text-ink/55">Qty {item.quantity}</p>
            </div>
            <p className="font-black">{money(item.line_total_cents, item.product.currency)}</p>
            <button className="grid h-10 w-10 place-items-center rounded-md border border-ink/10" onClick={() => remove(item.id)} aria-label="Remove item">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center">
        <p className="text-2xl font-black">Total {money(total)}</p>
        <Button className="w-full sm:w-fit">
          <Link to="/checkout">Checkout</Link>
        </Button>
      </div>
    </section>
  )
}
