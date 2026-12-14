import type { Rating, SatTrack, Track, Unit } from './types'

/**
 * Оценка балла SAT по ответам (упрощённая модель Раша / Эло).
 *
 * У каждого вопроса есть сложность b (в логитах): чем выше этап темы и сложность вопроса, тем больше b.
 * Вероятность верного ответа p = 1 / (1 + e^(b − θ)). После ответа θ сдвигается к правде:
 * верно на трудный вопрос — сильный рост, ошибка на лёгком — заметное падение.
 * Балл раздела = 200..800 из θ, плюс диапазон: чем меньше ответов, тем он шире.
 */

export const freshRating = (): Rating => ({ theta: -0.5, info: 0, n: 0 })

/** Базовая сложность этапа: 1 — база, 2 — уровень SAT, 3 — продвинутый. */
const STAGE_B: Record<number, number> = { 1: -1.2, 2: 0.4, 3: 1.6 }

/** Сложность вопроса в логитах. */
export const difficulty = (stage: number, diff: 1 | 2 | 3 = 2) => (STAGE_B[stage] ?? 0) + (diff - 2) * 0.6

export const pCorrect = (theta: number, b: number) => 1 / (1 + Math.exp(b - theta))

/** Обновить уровень после ответа. Шаг уменьшается по мере накопления ответов, но не до нуля. */
export function updateRating(r: Rating, b: number, ok: boolean): Rating {
  const p = pCorrect(r.theta, b)
  const k = Math.max(0.12, 1.1 / Math.sqrt(1 + r.n / 3))
  const theta = Math.max(-4, Math.min(4, r.theta + k * ((ok ? 1 : 0) - p)))
  return { theta, info: r.info + p * (1 - p), n: r.n + 1 }
}

const round10 = (n: number) => Math.round(n / 10) * 10
/** θ → балл раздела 200..800 (θ = 0 → 500; ±3 → около 280/720; дальше насыщение). */
export const thetaToScore = (theta: number) => round10(Math.max(200, Math.min(800, 500 + 300 * Math.tanh(theta / 2.6))))

/** Сколько ответов в разделе нужно, чтобы показывать балл. */
export const MIN_ANSWERS = 8

export interface SectionEstimate {
  score: number
  lo: number
  hi: number
  /** Достаточно ли ответов, чтобы показывать балл. */
  ready: boolean
  n: number
}

export function sectionEstimate(r: Rating): SectionEstimate {
  const se = 1 / Math.sqrt(Math.max(r.info, 0.25))
  const score = thetaToScore(r.theta)
  return {
    score,
    lo: Math.max(200, Math.min(score, thetaToScore(r.theta - se))),
    hi: Math.min(800, Math.max(score, thetaToScore(r.theta + se))),
    ready: r.n >= MIN_ANSWERS,
    n: r.n,
  }
}

export interface ScoreEstimate {
  m: SectionEstimate
  r: SectionEstimate
  total: number
  lo: number
  hi: number
  ready: boolean
}

export function totalEstimate(a: Record<SatTrack, Rating>): ScoreEstimate {
  const m = sectionEstimate(a.m)
  const r = sectionEstimate(a.r)
  return { m, r, total: m.score + r.score, lo: m.lo + r.lo, hi: m.hi + r.hi, ready: m.ready && r.ready }
}

/** Раздел SAT, к которому относится вопрос (слова — это Reading & Writing). */
export const satSection = (t: Track): SatTrack => (t === 'm' ? 'm' : 'r')

/** Сложность вопроса по его теме. */
export const questionB = (unit: Pick<Unit, 'stage'>, diff?: 1 | 2 | 3) => difficulty(unit.stage, diff)
