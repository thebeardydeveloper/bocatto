import { describe, it, expect } from 'vitest'

describe('smoke', () => {
  it('environment is configured', () => {
    expect(process.env.NODE_ENV).toBeDefined()
  })
})
