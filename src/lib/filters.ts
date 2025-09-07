import type { Prisma } from '@prisma/client'

export type RandomRecipeQuery = {
  ingredients?: string // comma-separated
  maxMinutes?: string
  difficulty?: string // 1..5
}

export function buildRecipeWhere(q: RandomRecipeQuery): Prisma.RecipeWhereInput {
  const where: Prisma.RecipeWhereInput = {}

  // ingredients: OR (cualquiera)
  const ingredients = q.ingredients
    ?.split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (ingredients && ingredients.length > 0) {
    where.ingredients = { hasSome: ingredients }
  }

  // tiempo total
  if (q.maxMinutes) {
    const n = Number(q.maxMinutes)
    if (!Number.isNaN(n)) where.totalMinutes = { lte: n }
  }

  // dificultad 1..5
  if (q.difficulty) {
    const d = Number(q.difficulty)
    if (!Number.isNaN(d)) where.difficulty = d
  }

  return where
}
