import { UNITS, findQuestion } from '../content'
import { freshRating, questionB, satSection, totalEstimate, updateRating } from './ability'
import { dayString } from './dates'
import type { AnswerLog, Progress, SatTrack, Track } from './types'

/**
 * Аналитика по журналу ответов: точность по разделам SAT (domains) и темам,
 * время на вопрос, динамика балла, активность по дням.
 */

/** Домены SAT (как в официальной структуре экзамена) и какие наши темы в них входят. */
export const DOMAINS: { id: string; sec: SatTrack; units: string[] }[] = [
  { id: 'alg', sec: 'm', units: ['m2', 'm3', 'm7', 'm8'] },
  { id: 'adv', sec: 'm', units: ['m5', 'm10', 'm11'] },
  { id: 'psda', sec: 'm', units: ['m1', 'm4', 'm9', 'm14'] },
  { id: 'geo', sec: 'm', units: ['m6', 'm12', 'm13'] },
  { id: 'cs', sec: 'r', units: ['r1', 'r9', 'r10', 'r13', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'] },
  { id: 'ii', sec: 'r', units: ['r2', 'r5', 'r11', 'r14'] },
  { id: 'sec', sec: 'r', units: ['r3', 'r7', 'r8', 'r12'] },
  { id: 'eoi', sec: 'r', units: ['r4', 'r6'] },
]

const DOMAIN_OF = new Map(DOMAINS.flatMap(d => d.units.map(u => [u, d.id] as const)))

/** Темп настоящего SAT: секунд на вопрос (Math 70 мин / 44, R&W 64 мин / 54). */
export const SAT_PACE: Record<SatTrack, number> = { m: 95, r: 71 }

export interface Acc {
  n: number
  ok: number
  /** доля верных, 0..100 */
  acc: number
}

const acc = (n: number, ok: number): Acc => ({ n, ok, acc: n ? Math.round((ok / n) * 100) : 0 })

interface Resolved {
  e: AnswerLog
  track: Track
  unitId: string
  unitIndex: number
}

function resolve(log: AnswerLog[]): Resolved[] {
  const out: Resolved[] = []
  for (const e of log) {
    const b = findQuestion(e.q)
    if (!b) continue
    out.push({ e, track: b.track, unitIndex: b.unitIndex, unitId: UNITS[b.track][b.unitIndex].id })
  }
  return out
}

export interface DomainStat extends Acc {
  id: string
  sec: SatTrack
}

export function domainStats(p: Progress): DomainStat[] {
  const n = new Map<string, number>()
  const ok = new Map<string, number>()
  for (const r of resolve(p.log)) {
    const d = DOMAIN_OF.get(r.unitId)
    if (!d) continue
    n.set(d, (n.get(d) ?? 0) + 1)
    ok.set(d, (ok.get(d) ?? 0) + (r.e.ok ? 1 : 0))
  }
  return DOMAINS.map(d => ({ id: d.id, sec: d.sec, ...acc(n.get(d.id) ?? 0, ok.get(d.id) ?? 0) }))
}

export interface UnitStat extends Acc {
  track: Track
  unitIndex: number
  unitId: string
}

/** Точность по темам. Слабые темы — от худшей к лучшей, нужно хотя бы minN ответов. */
export function unitStats(p: Progress): UnitStat[] {
  const map = new Map<string, UnitStat>()
  for (const r of resolve(p.log)) {
    const s = map.get(r.unitId) ?? { track: r.track, unitIndex: r.unitIndex, unitId: r.unitId, n: 0, ok: 0, acc: 0 }
    s.n++
    if (r.e.ok) s.ok++
    map.set(r.unitId, s)
  }
  return [...map.values()].map(s => ({ ...s, acc: acc(s.n, s.ok).acc }))
}

export function weakestUnits(p: Progress, minN = 4, limit = 5): UnitStat[] {
  return unitStats(p)
    .filter(s => s.n >= minN && s.acc < 85)
    .sort((a, b) => a.acc - b.acc || b.n - a.n)
    .slice(0, limit)
}

export interface TimeStat {
  sec: SatTrack
  /** средние секунды на вопрос (по ответам, где время известно) */
  avg: number
  n: number
  pace: number
}

/** Среднее время на вопрос. Очень долгие ответы (>10 мин — ученик отошёл) не считаем. */
export function timeStats(p: Progress): TimeStat[] {
  const sum: Record<SatTrack, number> = { m: 0, r: 0 }
  const cnt: Record<SatTrack, number> = { m: 0, r: 0 }
  for (const r of resolve(p.log)) {
    const s = r.e.sec
    if (s === undefined || s <= 0 || s > 600 || r.track === 'v') continue
    const k = satSection(r.track)
    sum[k] += s
    cnt[k]++
  }
  return (['m', 'r'] as SatTrack[]).map(k => ({ sec: k, avg: cnt[k] ? Math.round(sum[k] / cnt[k]) : 0, n: cnt[k], pace: SAT_PACE[k] }))
}

export interface TrendPoint {
  day: string
  total: number
  m: number
  r: number
}

/**
 * Динамика балла: проигрываем журнал ответов через ту же модель, что и балл в углу,
 * и берём значение в конце каждого дня. Точки — только когда балл уже «готов».
 */
export function scoreTrend(p: Progress): TrendPoint[] {
  let a = { m: freshRating(), r: freshRating() }
  const byDay = new Map<string, TrendPoint>()
  for (const r of resolve(p.log)) {
    const sec = satSection(r.track)
    const b = findQuestion(r.e.q)!
    a = { ...a, [sec]: updateRating(a[sec], questionB(UNITS[b.track][b.unitIndex], b.q.diff), r.e.ok) }
    const est = totalEstimate(a)
    if (!est.ready) continue
    const day = dayString(new Date(r.e.at))
    byDay.set(day, { day, total: est.total, m: est.m.score, r: est.r.score })
  }
  return [...byDay.values()]
}

/** Ответов по дням за последние `days` дней (для тепловой карты активности). */
export function activity(p: Progress, now = new Date(), days = 56): { day: string; n: number }[] {
  const counts = new Map<string, number>()
  for (const e of p.log) {
    const d = dayString(new Date(e.at))
    counts.set(d, (counts.get(d) ?? 0) + 1)
  }
  const out: { day: string; n: number }[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const k = dayString(d)
    out.push({ day: k, n: counts.get(k) ?? 0 })
  }
  return out
}

/** Сводка: всего ответов, точность, за последние 7 дней и за 7 дней до них. */
export function summary(p: Progress, now = new Date()) {
  const t = now.getTime()
  const wk = 7 * 864e5
  let n7 = 0,
    ok7 = 0,
    nPrev = 0,
    okPrev = 0
  for (const e of p.log) {
    const age = t - e.at
    if (age < wk) {
      n7++
      if (e.ok) ok7++
    } else if (age < 2 * wk) {
      nPrev++
      if (e.ok) okPrev++
    }
  }
  const all = acc(p.log.length, p.log.filter(e => e.ok).length)
  return { all, week: acc(n7, ok7), prev: acc(nPrev, okPrev) }
}
