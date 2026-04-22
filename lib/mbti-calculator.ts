// MBTI calculation logic with hesitation factor
// Questions are mapped to dimensions:
// Q1-4: E vs I (0 = E, 1 = I)
// Q5-8: S vs N (0 = S, 1 = N)
// Q9-12: T vs F (0 = T, 1 = F)
// Q13-16: J vs P (0 = J, 1 = P)

export type DimensionScores = {
  E: number
  I: number
  S: number
  N: number
  T: number
  F: number
  J: number
  P: number
}

export type CalculationResult = {
  type: string
  scores: DimensionScores
  percentages: {
    EI: { left: number; right: number }
    SN: { left: number; right: number }
    TF: { left: number; right: number }
    JP: { left: number; right: number }
  }
  hesitationProfile: "decisive" | "balanced" | "reflective"
  avgResponseTime: number
}

export function calculateMBTI(answers: number[], hesitationData: number[] = []): CalculationResult {
  if (answers.length !== 16) {
    throw new Error("Must have 16 answers")
  }
  
  // Base scores
  const scores: DimensionScores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  }
  
  // Calculate average response time for hesitation factor
  const avgResponseTime = hesitationData.length > 0 
    ? hesitationData.reduce((a, b) => a + b, 0) / hesitationData.length 
    : 5
  
  // Hesitation factor: faster = more decisive tendency
  // This provides a small modifier (max ±0.5 points per dimension)
  const hesitationModifier = (avgResponseTime < 4) ? 0.3 : (avgResponseTime > 8) ? -0.3 : 0
  
  // E vs I (Questions 0-3)
  for (let i = 0; i < 4; i++) {
    if (answers[i] === 0) scores.E++
    else scores.I++
  }
  
  // S vs N (Questions 4-7)
  for (let i = 4; i < 8; i++) {
    if (answers[i] === 0) scores.S++
    else scores.N++
  }
  
  // T vs F (Questions 8-11)
  for (let i = 8; i < 12; i++) {
    if (answers[i] === 0) scores.T++
    else scores.F++
  }
  
  // J vs P (Questions 12-15)
  for (let i = 12; i < 16; i++) {
    if (answers[i] === 0) scores.J++
    else scores.P++
  }
  
  // Apply hesitation modifier to certain dimensions
  // Decisive people tend toward E, T, J
  // Reflective people tend toward I, F, P
  if (hesitationModifier !== 0) {
    scores.E += hesitationModifier
    scores.I -= hesitationModifier
    scores.J += hesitationModifier
    scores.P -= hesitationModifier
  }
  
  // Calculate percentages for each dimension
  const calculatePercentage = (left: number, right: number) => {
    const total = Math.max(left + right, 0.01)
    return {
      left: Math.round((Math.max(0, left) / total) * 100),
      right: Math.round((Math.max(0, right) / total) * 100)
    }
  }
  
  const percentages = {
    EI: calculatePercentage(scores.E, scores.I),
    SN: calculatePercentage(scores.S, scores.N),
    TF: calculatePercentage(scores.T, scores.F),
    JP: calculatePercentage(scores.J, scores.P)
  }
  
  // Determine hesitation profile
  let hesitationProfile: "decisive" | "balanced" | "reflective"
  if (avgResponseTime < 4) {
    hesitationProfile = "decisive"
  } else if (avgResponseTime > 8) {
    hesitationProfile = "reflective"
  } else {
    hesitationProfile = "balanced"
  }
  
  // Determine final type
  const type = [
    scores.E >= scores.I ? "E" : "I",
    scores.S >= scores.N ? "S" : "N",
    scores.T >= scores.F ? "T" : "F",
    scores.J >= scores.P ? "J" : "P"
  ].join("")
  
  return {
    type,
    scores,
    percentages,
    hesitationProfile,
    avgResponseTime
  }
}
