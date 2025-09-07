import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { buildRecipeWhere } from '@/lib/filters'

const QuerySchema = z.object({
  ingredients: z.string().optional(), // comma-separated
  maxMinutes: z.string().optional(),
  difficulty: z.string().optional() // 1..5
})

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const parsed = QuerySchema.safeParse(Object.fromEntries(searchParams))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Parámetros inválidos' }, { status: 400 })
  }

  const where = buildRecipeWhere(parsed.data)

  const count = await prisma.recipe.count({ where })
  if (count === 0) {
    return NextResponse.json({ recipe: null })
  }

  const skip = Math.floor(Math.random() * count)
  const recipe = await prisma.recipe.findFirst({ where, skip })
  return NextResponse.json({ recipe })
}
