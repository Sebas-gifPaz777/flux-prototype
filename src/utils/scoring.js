// Scoring utilities for HPI prototype
// - scoreToRating: converts 1-5 average to 0-100 scale
// - computeScores: given dimensions and answers map, returns per-dimension scores and weighted total

export const scoreToRating = (value) => Math.round(value * 20)

export function computeScores(dimensions, answers) {
  const dimensionScores = dimensions.map((dimension) => {
    const sum = dimension.items.reduce((total, item) => {
      const v = answers?.[item.id] ?? 0
      return total + Number(v)
    }, 0)
    const avg = dimension.items.length ? sum / dimension.items.length : 0
    const score = scoreToRating(avg)
    return {
      name: dimension.name,
      code: dimension.code,
      weight: dimension.weight,
      score,
      description: dimension.description,
    }
  })

  const total = Math.round(dimensionScores.reduce((acc, d) => acc + d.score * d.weight, 0))

  return { dimensionScores, total }
}
