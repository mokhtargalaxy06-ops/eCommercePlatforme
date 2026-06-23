import { useQuery } from '@tanstack/react-query'
import { ShoppingBag } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { fetchProduct } from '../../lib/api'
import { money } from '../../lib/format'
import { Seo } from '../../lib/seo'
import { useCartStore } from '../../stores/cartStore'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const add = useCartStore((state) => state.add)
  const query = useQuery({ queryKey: ['product', slug], queryFn: () => fetchProduct(slug), enabled: Boolean(slug) })
  const product = query.data
  const image = product?.images?.[0]

  if (query.isLoading) return <div className="mx-auto max-w-7xl px-4 py-10">Loading product...</div>
  if (!product) return <div className="mx-auto max-w-7xl px-4 py-10">Product not found.</div>

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
      <Seo title={product.name} description={product.description} />
      <div className="aspect-square overflow-hidden rounded-lg bg-ink/5">
        {image ? <img className="h-full w-full object-cover" src={image.url} alt={image.alt_text ?? product.name} /> : null}
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-sm font-bold uppercase text-moss">{product.brand?.name}</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">{product.name}</h1>
        <p className="mt-4 text-lg text-ink/70">{product.description}</p>
        <p className="mt-6 text-3xl font-black">{money(product.price_cents, product.currency)}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {product.variants?.map((variant) => (
            <span key={variant.id} className="rounded-md border border-ink/10 bg-white px-3 py-2 text-sm font-semibold">
              {variant.color ?? 'Default'} / {variant.size ?? 'One size'}
            </span>
          ))}
        </div>
        <Button className="mt-8 w-full sm:w-fit" onClick={() => add(product, product.variants?.[0])}>
          <ShoppingBag className="mr-2" size={18} />
          Add to cart
        </Button>
      </div>
    </section>
  )
}
