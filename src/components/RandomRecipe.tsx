"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'
import { clsx } from 'clsx'

type Recipe = {
  id: string
  title: string
  description: string
  author: string
  ingredients: string[]
  steps: string[]
  categories: string[]
  tags: string[]
  totalMinutes: number
  difficulty: number // 1..5
  imageUrl?: string | null
}

function useRandomRecipe() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [recipe, setRecipe] = useState<Recipe | null>(null)

  const fetchRecipe = useCallback(async (params?: URLSearchParams) => {
    setLoading(true)
    setError(null)
    try {
      const url = new URL('/api/recipes/random', window.location.origin)
      if (params) url.search = params.toString()
      const res = await fetch(url.toString(), { cache: 'no-store' })
      const data = await res.json()
      setRecipe(data.recipe)
    } catch (e: any) {
      setError('No se pudo cargar la receta.')
    } finally {
      setLoading(false)
    }
  }, [])

  return { loading, error, recipe, fetchRecipe }
}

export default function RandomRecipe() {
  const { loading, error, recipe, fetchRecipe } = useRandomRecipe()
  const [ingredients, setIngredients] = useState('')
  const [maxMinutes, setMaxMinutes] = useState('')
  const [difficulty, setDifficulty] = useState('')

  const params = useMemo(() => {
    const p = new URLSearchParams()
    if (ingredients.trim()) p.set('ingredients', ingredients)
    if (maxMinutes.trim()) p.set('maxMinutes', maxMinutes)
    if (difficulty.trim()) p.set('difficulty', difficulty)
    return p
  }, [ingredients, maxMinutes, difficulty])

  useEffect(() => {
    // Carga inicial sin filtros
    fetchRecipe()
  }, [fetchRecipe])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    fetchRecipe(params)
  }

  return (
    <section className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="block text-sm font-medium">Ingredientes</label>
          <input
            className="w-full rounded-md border border-gray-300 p-2 text-sm"
            placeholder="tomate, pollo"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
          <p className="text-xs text-gray-500">Separar por comas</p>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 space-y-1">
            <label className="block text-sm font-medium">Tiempo total máx. (min)</label>
            <input
              inputMode="numeric"
              className="w-full rounded-md border border-gray-300 p-2 text-sm"
              placeholder="30"
              value={maxMinutes}
              onChange={(e) => setMaxMinutes(e.target.value)}
            />
          </div>
          <div className="flex-1 space-y-1">
            <label className="block text-sm font-medium">Dificultad</label>
            <select
              className="w-full rounded-md border border-gray-300 p-2 text-sm"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="">Cualquiera</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className={clsx(
              'flex-1 rounded-md bg-gray-900 p-2 text-sm font-medium text-white',
              loading && 'opacity-70'
            )}
            disabled={loading}
          >
            Buscar
          </button>
          <button
            type="button"
            onClick={() => fetchRecipe(params)}
            className={clsx(
              'flex-1 rounded-md border border-gray-300 p-2 text-sm font-medium',
              loading && 'opacity-70'
            )}
            disabled={loading}
          >
            Otra receta
          </button>
        </div>
      </form>

      <div className="rounded-lg border border-gray-200 p-4">
        {loading && <p className="text-sm">Cargando…</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!loading && !error && !recipe && (
          <p className="text-sm text-gray-600">No hay recetas que cumplan los filtros.</p>
        )}
        {recipe && (
          <article className="space-y-2">
            <h2 className="text-lg font-semibold">{recipe.title}</h2>
            <p className="text-sm text-gray-700">{recipe.description}</p>
            <p className="text-xs text-gray-500">
              Tiempo: {recipe.totalMinutes} min · Dificultad: {recipe.difficulty}/5
            </p>
            <div>
              <h3 className="text-sm font-medium">Ingredientes</h3>
              <ul className="list-disc pl-5 text-sm">
                {recipe.ingredients.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            {recipe.steps?.length ? (
              <div>
                <h3 className="text-sm font-medium">Pasos</h3>
                <ol className="list-decimal pl-5 text-sm space-y-1">
                  {recipe.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>
            ) : null}
            <p className="text-xs text-gray-500">
              Autor: {recipe.author}
              {recipe.categories?.length ? ' · Categorías: ' + recipe.categories.join(', ') : ''}
              {recipe.tags?.length ? ' · Tags: ' + recipe.tags.join(', ') : ''}
            </p>
          </article>
        )}
      </div>
    </section>
  )
}
