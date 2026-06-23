import { Link } from 'react-router-dom'
import { ShoppingBag, Star } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { money } from '../../lib/format'
import { useCartStore } from '../../stores/cartStore'
import type { Product } from '../../types/api'

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((state) => state.add)
  const image = product.images?.[0]

  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
      <Link to={`/products/${product.slug}`} className="block aspect-[4/3] bg-ink/5">
        {image ? <img className="h-full w-full object-cover" src={image.url} alt={image.alt_text ?? product.name} /> : null}
      </Link>
      <div className="space-y-4 p-4">
        <div>
          <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase text-ink/50">
            <span>{product.brand?.name ?? 'Independent'}</span>
            <span className="inline-flex items-center gap-1">
              <Star size={14} className="fill-clay text-clay" />
              {product.rating}
            </span>
          </div>
          <Link to={`/products/${product.slug}`} className="mt-1 block text-lg font-black">
            {product.name}
          </Link>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-black">{money(product.price_cents, product.currency)}</p>
            {product.compare_at_price_cents ? <p className="text-sm text-ink/45 line-through">{money(product.compare_at_price_cents)}</p> : null}
          </div>
          <Button className="h-11 w-11 px-0" onClick={() => add(product, product.variants?.[0])} aria-label={`Add ${product.name} to cart`}>
            <ShoppingBag size={18} />
          </Button>
        </div>
      </div>
    </article>
  )
}
