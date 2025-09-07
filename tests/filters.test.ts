import { describe, it, expect } from 'vitest'
import { buildRecipeWhere } from '../src/lib/filters'

describe('buildRecipeWhere', () => {
  it('creates OR filter for any ingredient (hasSome)', () => {
    const where = buildRecipeWhere({ ingredients: 'tomate, pollo' })
    // @ts-expect-no-error - structure assertion
    expect(where.ingredients).toEqual({ hasSome: ['tomate', 'pollo'] })
  })

  it('applies max total minutes', () => {
    const where = buildRecipeWhere({ maxMinutes: '30' })
    expect(where.totalMinutes).toEqual({ lte: 30 })
  })

  it('applies numeric difficulty 1..5', () => {
    const where = buildRecipeWhere({ difficulty: '4' })
    expect(where.difficulty).toBe(4)
  })
})
