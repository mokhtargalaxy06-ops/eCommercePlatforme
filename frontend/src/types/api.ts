export type ApiCollection<T> = {
  data: T[]
  links?: Record<string, string | null>
  meta?: Record<string, unknown>
}

export type ProductImage = {
  id: number
  url: string
  alt_text: string | null
  is_primary: boolean
}

export type ProductVariant = {
  id: number
  sku: string
  size: string | null
  color: string | null
  price_cents: number | null
  stock: number
  is_active: boolean
}

export type Product = {
  id: number
  name: string
  slug: string
  description: string
  price_cents: number
  compare_at_price_cents: number | null
  currency: string
  rating: number
  review_count: number
  is_active?: boolean
  is_featured?: boolean
  brand?: { id: number; name: string; slug: string }
  images?: ProductImage[]
  variants?: ProductVariant[]
}

export type CartItem = {
  id: string
  product: Product
  variant?: ProductVariant | null
  quantity: number
  unit_price_cents: number
  line_total_cents: number
}
