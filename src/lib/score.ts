export type ResultType = 'prioridade' | 'qualificada' | 'potencial' | 'sem-perfil'

export function classify(score: number, gateFailed: boolean): ResultType {
  if (gateFailed) return 'sem-perfil'
  if (score >= 110) return 'prioridade'
  if (score >= 65) return 'qualificada'
  if (score >= 35) return 'potencial'
  return 'sem-perfil'
}

export function pathFor(result: string): string {
  return `/resultado/${result}`
}
