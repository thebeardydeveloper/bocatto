import Link from 'next/link'
import RandomRecipe from '@/components/RandomRecipe'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-md p-4 space-y-6">
      <header className="pt-4">
        <h1 className="text-2xl font-semibold">Bocatto</h1>
        <p className="text-sm text-gray-600">Encuentra una receta aleatoria según tus filtros.</p>
      </header>

      <RandomRecipe />

      <footer className="py-8 text-center text-xs text-gray-500">
        <Link href="/docs">Documentación</Link>
      </footer>
    </main>
  )
}
