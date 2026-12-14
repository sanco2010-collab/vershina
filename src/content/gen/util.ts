import type { Question } from '../../lib/types'

/** Детерминированный генератор случайных чисел: одинаковые задания при каждом запуске (стабильные id). */
export function rng(seed: number) {
  let a = seed >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T,>(arr: readonly T[]): T => arr[Math.floor(next() * arr.length)],
    sign: () => (next() < 0.5 ? -1 : 1),
  }
}
export type Rng = ReturnType<typeof rng>

export type Gen = Omit<Question, 'id'>
export type Template = (r: Rng) => Gen

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))

/** Число без лишних нулей: 2.50 → 2.5, −3 с настоящим минусом не нужен (SAT пишет "-"). */
export const num = (n: number) => {
  const r = Math.round(n * 1000) / 1000
  return Object.is(r, -0) ? '0' : String(r)
}

/** Дробь a/b в несократимом виде (целое, если делится). */
export function frac(a: number, b: number) {
  if (b < 0) {
    a = -a
    b = -b
  }
  const g = gcd(a, b) || 1
  const p = a / g
  const q = b / g
  return q === 1 ? String(p) : `${p}/${q}`
}

/**
 * Варианты ответа: верный первым (answer = 0), затем отвлекающие без повторов.
 * Если отвлекающих не хватает, добавляются соседние числа.
 */
export function options(correct: string | number, distractors: (string | number)[]): { choices: string[]; answer: 0 } {
  const c = String(correct)
  const out = [c]
  for (const d of distractors.map(String)) if (!out.includes(d) && out.length < 4) out.push(d)
  const base = Number(c)
  let k = 1
  while (out.length < 4) {
    const cand = Number.isFinite(base) ? num(base + k) : `${c} (${k})`
    if (!out.includes(cand)) out.push(cand)
    k = k > 0 ? -k : -k + 1
  }
  return { choices: out, answer: 0 }
}

/** Собрать задания из шаблонов: perTemplate вариантов каждого, id вида m3-g2-4. */
export function build(unitId: string, seed: number, templates: Template[], perTemplate: number): Question[] {
  const out: Question[] = []
  templates.forEach((tpl, ti) => {
    const r = rng(seed * 1000 + ti * 37 + 11)
    const seen = new Set<string>()
    let tries = 0
    let vi = 0
    while (vi < perTemplate && tries < perTemplate * 20) {
      tries++
      const g = tpl(r)
      const key = (g.passage ?? '') + g.question
      if (seen.has(key)) continue
      seen.add(key)
      vi++
      out.push({ ...g, id: `${unitId}-g${ti + 1}-${vi}` })
    }
  })
  return out
}
