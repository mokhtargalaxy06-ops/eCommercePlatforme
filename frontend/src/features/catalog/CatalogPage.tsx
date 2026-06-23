import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../../lib/seo'
import { fetchProducts } from '../../lib/api'
import { ProductCard } from './ProductCard'

export function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const query = useQuery({
    queryKey: ['products', Object.fromEntries(params)],
    queryFn: () => fetchProducts(Object.fromEntries(params)),
  })

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Shop" description="Browse responsive, filterable product catalog with variants and stock." />
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-lg border border-ink/10 bg-white p-4">
          <div className="mb-4 flex items-center gap-2 font-black">
            <SlidersHorizontal size={18} />
            Filters
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-semibold">
              Search
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={params.get('q') ?? ''} onChange={(event) => updateParam('q', event.target.value)} />
            </label>
            <label className="block text-sm font-semibold">
              Sort
              <select className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={params.get('sort') ?? 'latest'} onChange={(event) => updateParam('sort', event.target.value)}>
                <option value="latest">Latest</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
        </aside>
        <div>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-moss">Modern essentials</p>
              <h1 className="text-4xl font-black sm:text-5xl">Product Catalog</h1>
            </div>
            <p className="max-w-md text-sm text-ink/60">Advanced filters, variants, pricing, stock, and SEO-ready product routes are wired into the API shape.</p>
          </div>
          {query.isLoading ? <p>Loading products...</p> : null}
          {query.isError ? <p className="text-clay">Products could not be loaded.</p> : null}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {query.data?.data.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
