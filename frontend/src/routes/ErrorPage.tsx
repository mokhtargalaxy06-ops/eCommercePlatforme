import { AlertTriangle } from 'lucide-react'
import { Link, useRouteError } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Seo } from '../lib/seo'

export function ErrorPage() {
  const error = useRouteError() as { status?: number; statusText?: string; message?: string }
  const title = error?.status === 404 ? 'Page not found' : 'Something went wrong'

  return (
    <section className="mx-auto grid min-h-[70vh] max-w-3xl place-items-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <Seo title={title} />
      <div>
        <AlertTriangle className="mx-auto text-clay" size={40} />
        <h1 className="mt-5 text-4xl font-black">{title}</h1>
        <p className="mt-3 text-ink/65">{error?.statusText ?? error?.message ?? 'The route you opened is not available.'}</p>
        <Button className="mt-6">
          <Link to="/">Back to shop</Link>
        </Button>
      </div>
    </section>
  )
}
