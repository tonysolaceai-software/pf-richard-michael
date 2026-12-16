import { describe, expect, it } from 'vitest'
import { benchmark, evaluateBenchmark, weightedScore } from '../src/lib/evaluation'

describe('evaluation lab', () => {
  it('applies the documented 50/30/20 weights', () => {
    expect(weightedScore({ correctness: 100, grounding: 0, clarity: 0 })).toBe(50)
    expect(weightedScore({ correctness: 0, grounding: 100, clarity: 0 })).toBe(30)
    expect(weightedScore({ correctness: 0, grounding: 0, clarity: 100 })).toBe(20)
  })
  it('recalculates passes when the acceptance threshold changes', () => {
    expect(evaluateBenchmark('candidate-a', 0).passed).toBe(benchmark.length)
    expect(evaluateBenchmark('candidate-a', 100).passed).toBe(0)
  })
  it('compares distinct candidates and handles empty inputs', () => {
    expect(evaluateBenchmark('candidate-a', 80).average).not.toBe(evaluateBenchmark('candidate-b', 80).average)
    expect(evaluateBenchmark('candidate-b', 80, [])).toMatchObject({ average: 0, passed: 0, total: 0 })
  })
})
