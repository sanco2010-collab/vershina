import { UNITS, findQuestion } from '../content'
import { scoreTrend } from './analytics'
import { KNOWN_BOX } from './vocab'
import type { Progress, SatTrack, Track } from './types'

/** SAT Wrapped: итоги учёбы за период (по журналу ответов). */

export type Persona = 'owl' | 'lark' | 'sprinter' | 'marathon' | 'steady'

export interface Wrapped {
  answers: number
  correct: number
  minutes: number
  days: number
  bestStreak: number
  topTopic: { track: Track; unitIndex: number; ok: number } | null
  hardTopic: { track: Track; unitIndex: number; acc: number } | null
  scoreFrom: number | null
  scoreTo: number | null
  words: number
  defeated: number
  mocks: number
  bestMock: number
  /** день недели 0..6 (0 — воскресенье), когда занимался больше всего */
  topWeekday: number | null
  persona: Persona
  sectionShare: Record<SatTrack, number>
}

export function wrapped(p: Progress, since = 0): Wrapped {
  const log = p.log.filter(e => e.at >= since)
  const byUnit = new Map<string, { track: Track; unitIndex: number; n: number; ok: number }>()
  const hours = new Array(24).fill(0)
  const weekdays = new Array(7).fill(0)
  const days = new Set<string>()
  const sec: Record<SatTrack, number> = { m: 0, r: 0 }
  let seconds = 0
  for (const e of log) {
    const b = findQuestion(e.q)
    const d = new Date(e.at)
    hours[d.getHours()]++
    weekdays[d.getDay()]++
    days.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)
    seconds += Math.min(e.sec ?? 45, 600)
    if (!b) continue
    sec[b.track === 'm' ? 'm' : 'r']++
    const id = UNITS[b.track][b.unitIndex].id
    const s = byUnit.get(id) ?? { track: b.track, unitIndex: b.unitIndex, n: 0, ok: 0 }
    s.n++
    if (e.ok) s.ok++
    byUnit.set(id, s)
  }
  const units = [...byUnit.values()]
  const top = units.slice().sort((a, b) => b.ok - a.ok)[0]
  const hard = units.filter(u => u.n >= 5).sort((a, b) => a.ok / a.n - b.ok / b.n)[0]
  const trend = scoreTrend({ ...p, log: p.log }).filter(t => new Date(`${t.day}T23:59:59`).getTime() >= since)
  const late = hours.slice(21).reduce((a, b) => a + b, 0) + hours.slice(0, 4).reduce((a, b) => a + b, 0)
  const early = hours.slice(5, 10).reduce((a, b) => a + b, 0)
  const perDay = days.size ? log.length / days.size : 0
  const persona: Persona =
    log.length && late / log.length > 0.35 ? 'owl' : log.length && early / log.length > 0.35 ? 'lark' : perDay >= 40 ? 'marathon' : perDay > 0 && perDay < 12 && days.size >= 10 ? 'steady' : 'sprinter'
  const total = sec.m + sec.r || 1
  return {
    answers: log.length,
    correct: log.filter(e => e.ok).length,
    minutes: Math.round(seconds / 60),
    days: days.size,
    bestStreak: p.bestStreak,
    topTopic: top ? { track: top.track, unitIndex: top.unitIndex, ok: top.ok } : null,
    hardTopic: hard ? { track: hard.track, unitIndex: hard.unitIndex, acc: Math.round((hard.ok / hard.n) * 100) } : null,
    scoreFrom: trend.length ? trend[0].total : null,
    scoreTo: trend.length ? trend[trend.length - 1].total : null,
    words: Object.values(p.words).filter(w => w.box >= KNOWN_BOX).length,
    defeated: Object.values(p.mistakeBook).filter(e => e.mastered).length,
    mocks: p.mocks.length,
    bestMock: p.mocks.reduce((b, m) => Math.max(b, m.total ?? 0), 0),
    topWeekday: log.length ? weekdays.indexOf(Math.max(...weekdays)) : null,
    persona,
    sectionShare: { m: Math.round((sec.m / total) * 100), r: Math.round((sec.r / total) * 100) },
  }
}
