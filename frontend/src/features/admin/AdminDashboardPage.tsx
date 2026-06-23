import { FormEvent, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit3, PackagePlus, Save, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { api } from '../../lib/api'
import { money } from '../../lib/format'
import { Seo } from '../../lib/seo'
import { useAuthStore } from '../../stores/authStore'
import type { ApiCollection, Product } from '../../types/api'

type ProductForm = {
  name: string
  slug: string
  description: string
  price_cents: string
  compare_at_price_cents: string
  image_url: string
  image_alt_text: string
  currency: string
  is_active: boolean
  is_featured: boolean
}

const emptyForm: ProductForm = {
  name: '',
  slug: '',
  description: '',
  price_cents: '',
  compare_at_price_cents: '',
  image_url: '',
  image_alt_text: '',
  currency: 'USD',
  is_active: true,
  is_featured: false,
}

function productToForm(product: Product): ProductForm {
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    price_cents: String(product.price_cents),
    compare_at_price_cents: product.compare_at_price_cents ? String(product.compare_at_price_cents) : '',
    image_url: product.images?.[0]?.url ?? '',
    image_alt_text: product.images?.[0]?.alt_text ?? product.name,
    currency: product.currency,
    is_active: true,
    is_featured: Boolean(product.is_featured),
  }
}

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function toPayload(form: ProductForm) {
  return {
    name: form.name,
    slug: form.slug,
    description: form.description,
    price_cents: Number(form.price_cents),
    compare_at_price_cents: form.compare_at_price_cents ? Number(form.compare_at_price_cents) : null,
    currency: form.currency,
    is_active: form.is_active,
    is_featured: form.is_featured,
    category_ids: [],
    images: form.image_url
      ? [
          {
            path: form.image_url,
            alt_text: form.image_alt_text || form.name,
            is_primary: true,
          },
        ]
      : [],
    variants: [],
  }
}

export function AdminDashboardPage() {
  const queryClient = useQueryClient()
  const user = useAuthStore((state) => state.user)
  const isAdmin = useMemo(() => user?.roles?.some((role) => role.name === 'admin') ?? false, [user])
  const [form, setForm] = useState<ProductForm>(emptyForm)
  const [editing, setEditing] = useState<Product | null>(null)
  const [message, setMessage] = useState('')

  const products = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const { data } = await api.get<ApiCollection<Product>>('/admin/products')
      return data.data
    },
    enabled: isAdmin,
  })

  const saveProduct = useMutation({
    mutationFn: async () => {
      const payload = toPayload(form)

      if (editing) {
        const { data } = await api.put<{ data: Product }>(`/admin/products/${editing.id}`, payload)
        return data.data
      }

      const { data } = await api.post<{ data: Product }>('/admin/products', payload)
      return data.data
    },
    onSuccess: async () => {
      setForm(emptyForm)
      setEditing(null)
      setMessage('Product saved.')
      await queryClient.invalidateQueries({ queryKey: ['admin-products'] })
    },
  })

  const deleteProduct = useMutation({
    mutationFn: async (productId: number) => {
      await api.delete(`/admin/products/${productId}`)
    },
    onSuccess: async () => {
      setMessage('Product deleted.')
      await queryClient.invalidateQueries({ queryKey: ['admin-products'] })
    },
  })

  useEffect(() => {
    if (!editing && form.name && !form.slug) {
      setForm((current) => ({ ...current, slug: toSlug(current.name) }))
    }
  }, [editing, form.name, form.slug])

  const update = (key: keyof ProductForm, value: string | boolean) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    saveProduct.mutate()
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Admin" />
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <h1 className="text-4xl font-black">Admin Login Required</h1>
          <p className="mt-3 text-ink/65">Sign in with the admin account to manage products, orders, users, and analytics.</p>
          <Button className="mt-6">
            <Link to="/signin">Sign in</Link>
          </Button>
        </div>
      </section>
    )
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Admin access denied" />
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <h1 className="text-4xl font-black">Admin Access Only</h1>
          <p className="mt-3 text-ink/65">Your current account is signed in, but it does not have the admin role.</p>
          <p className="mt-4 rounded-md bg-moss/10 p-3 text-sm font-semibold text-moss">Demo admin: admin@example.com / password</p>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Admin Dashboard" />
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase text-moss">Admin console</p>
          <h1 className="mt-2 text-4xl font-black">Product CRUD</h1>
        </div>
        <p className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-ink/65">Signed in as {user.email}</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
        <form onSubmit={submit} className="h-fit rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <div className="flex items-center gap-2">
            <PackagePlus size={22} className="text-clay" />
            <h2 className="text-xl font-black">{editing ? 'Edit product' : 'Create product'}</h2>
          </div>

          <div className="mt-5 space-y-4">
            <label className="block text-sm font-semibold">
              Name
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={form.name} onChange={(event) => update('name', event.target.value)} required />
            </label>
            <label className="block text-sm font-semibold">
              Slug
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={form.slug} onChange={(event) => update('slug', toSlug(event.target.value))} required />
            </label>
            <label className="block text-sm font-semibold">
              Description
              <textarea className="mt-1 min-h-28 w-full rounded-md border border-ink/15 px-3 py-2" value={form.description} onChange={(event) => update('description', event.target.value)} required />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-semibold">
                Price cents
                <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="number" min="0" value={form.price_cents} onChange={(event) => update('price_cents', event.target.value)} required />
              </label>
              <label className="block text-sm font-semibold">
                Compare cents
                <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="number" min="0" value={form.compare_at_price_cents} onChange={(event) => update('compare_at_price_cents', event.target.value)} />
              </label>
            </div>
            <label className="block text-sm font-semibold">
              Currency
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3 uppercase" maxLength={3} value={form.currency} onChange={(event) => update('currency', event.target.value.toUpperCase())} required />
            </label>
            <label className="block text-sm font-semibold">
              Product image URL
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" type="url" value={form.image_url} onChange={(event) => update('image_url', event.target.value)} placeholder="https://example.com/product.jpg" required />
            </label>
            <label className="block text-sm font-semibold">
              Image alt text
              <input className="mt-1 h-11 w-full rounded-md border border-ink/15 px-3" value={form.image_alt_text} onChange={(event) => update('image_alt_text', event.target.value)} placeholder="Short image description" />
            </label>
            {form.image_url ? (
              <div className="overflow-hidden rounded-md border border-ink/10 bg-ink/5">
                <img className="aspect-[4/3] w-full object-cover" src={form.image_url} alt={form.image_alt_text || form.name || 'Product preview'} />
              </div>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-2 text-sm font-semibold">
                <input type="checkbox" checked={form.is_active} onChange={(event) => update('is_active', event.target.checked)} />
                Active
              </label>
              <label className="flex items-center gap-2 text-sm font-semibold">
                <input type="checkbox" checked={form.is_featured} onChange={(event) => update('is_featured', event.target.checked)} />
                Featured
              </label>
            </div>
          </div>

          {saveProduct.isError ? <p className="mt-4 rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">Product could not be saved. Check required fields and unique slug.</p> : null}
          {message ? <p className="mt-4 rounded-md bg-moss/10 p-3 text-sm font-semibold text-moss">{message}</p> : null}

          <div className="mt-5 flex gap-3">
            <Button className="flex-1" disabled={saveProduct.isPending}>
              <Save className="mr-2" size={18} />
              {saveProduct.isPending ? 'Saving...' : 'Save'}
            </Button>
            {editing ? (
              <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(emptyForm) }}>
                Cancel
              </Button>
            ) : null}
          </div>
        </form>

        <div className="rounded-lg border border-ink/10 bg-white shadow-soft">
          <div className="border-b border-ink/10 p-5">
            <h2 className="text-xl font-black">Products</h2>
            <p className="mt-1 text-sm text-ink/55">{products.data?.length ?? 0} products loaded</p>
          </div>
          <div className="divide-y divide-ink/10">
            {products.isLoading ? <p className="p-5">Loading products...</p> : null}
            {products.data?.map((product) => (
              <article key={product.id} className="grid gap-4 p-5 md:grid-cols-[96px_1fr_auto] md:items-center">
                <div className="h-24 w-24 overflow-hidden rounded-md bg-ink/5">
                  {product.images?.[0] ? <img className="h-full w-full object-cover" src={product.images[0].url} alt={product.images[0].alt_text ?? product.name} /> : null}
                </div>
                <div>
                  <p className="text-lg font-black">{product.name}</p>
                  <p className="text-sm text-ink/55">{product.slug}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-ink/65">{product.description}</p>
                  <p className="mt-2 font-bold">{money(product.price_cents, product.currency)}</p>
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" onClick={() => { setEditing(product); setForm(productToForm(product)); setMessage('') }} aria-label={`Edit ${product.name}`}>
                    <Edit3 size={18} />
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => deleteProduct.mutate(product.id)} disabled={deleteProduct.isPending} aria-label={`Delete ${product.name}`}>
                    <Trash2 size={18} />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
