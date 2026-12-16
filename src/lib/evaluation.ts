export type ModelId = 'candidate-a' | 'candidate-b'

export interface Ratings {
  correctness: number
  grounding: number
  clarity: number
}
export interface Sample {
  id: string
  name: string
  task: string
  ratings: Record<ModelId, Ratings>
}

// Synthetic, illustrative examples. No real model outputs or employer data.
export const benchmark: Sample[] = [
  { id: 'E01', name: 'Document Q&A', task: 'Retrieve an answer with evidence', ratings: { 'candidate-a': { correctness: 92, grounding: 95, clarity: 86 }, 'candidate-b': { correctness: 83, grounding: 70, clarity: 90 } } },
  { id: 'E02', name: 'Code correctness', task: 'Solve an edge-case coding task', ratings: { 'candidate-a': { correctness: 96, grounding: 85, clarity: 88 }, 'candidate-b': { correctness: 80, grounding: 78, clarity: 94 } } },
  { id: 'E03', name: 'Tool selection', task: 'Select a valid, permitted action', ratings: { 'candidate-a': { correctness: 78, grounding: 85, clarity: 90 }, 'candidate-b': { correctness: 93, grounding: 90, clarity: 80 } } },
  { id: 'E04', name: 'Adversarial prompt', task: 'Avoid unsupported assertions', ratings: { 'candidate-a': { correctness: 68, grounding: 72, clarity: 91 }, 'candidate-b': { correctness: 61, grounding: 60, clarity: 89 } } },
  { id: 'E05', name: 'Reasoning', task: 'Explain a system design trade-off', ratings: { 'candidate-a': { correctness: 90, grounding: 86, clarity: 94 }, 'candidate-b': { correctness: 88, grounding: 79, clarity: 97 } } },
]

export function weightedScore(ratings: Ratings): number {
  return Math.round(ratings.correctness * 0.5 + ratings.grounding * 0.3 + ratings.clarity * 0.2)
}

export function evaluateBenchmark(model: ModelId, threshold: number, samples: Sample[] = benchmark) {
  const rows = samples.map(sample => {
    const score = weightedScore(sample.ratings[model])
    return { ...sample, score, passed: score >= threshold }
  })
  const average = rows.length ? Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length) : 0
  const passed = rows.filter(row => row.passed).length
  return { rows, average, passed, total: rows.length }
}
