import { Heart } from 'lucide-react'
import { Seo } from '../../lib/seo'

export function WishlistPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Wishlist" />
      <h1 className="text-4xl font-black">Wishlist</h1>
      <div className="mt-6 rounded-lg border border-ink/10 bg-white p-6">
        <Heart size={28} className="text-clay" />
        <p className="mt-3 font-black">Saved products will appear here.</p>
      </div>
    </section>
  )
}
