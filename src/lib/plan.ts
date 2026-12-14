import { UNITS } from '../content'
import { weakestUnits } from './analytics'
import { dayString } from './dates'
import { dueMistakes } from './mistakes'
import { wordQueue } from './vocab'
import { currentUnit, daysUntil, estimateScore } from './progress'
import type { Progress, SatTrack, Track } from './types'

/**
 * Road to 1600: цель, сколько минут в день, и «Миссия на сегодня» — короткий список дел,
 * собранный из слабого раздела, слабых тем, ошибок к повторению и слов.
 */

export const MINUTE_OPTIONS = [20, 30, 45, 60, 90] as const
export const TARGETS = [1000, 1100, 1200, 1300, 1400, 1450, 1500, 1550, 1600] as const
export const MILESTONES = [800, 1000, 1200, 1400, 1600]

export type MissionKind = 'review' | 'lesson' | 'drill' | 'vocab' | 'mock'

export interface MissionItem {
  kind: MissionKind
  minutes: number
  track?: Track
  unitIndex?: number
  /** сколько заданий (для повторения ошибок) */
  n?: number
  done: boolean
}

/** Слабый раздел: по оценке балла, а если её ещё нет — по точности ответов. */
export function weakestSection(p: Progress): SatTrack {
  const s = estimateScore(p)
  if (s.m.n >= 4 && s.r.n >= 4) return s.m.score <= s.r.score ? 'm' : 'r'
  const acc = (t: SatTrack) => {
    const l = p.log.filter(e => (t === 'm' ? e.q.startsWith('m') : !e.q.startsWith('m')))
    return l.length ? l.filter(e => e.ok).length / l.length : 0.5
  }
  return acc('m') <= acc('r') ? 'm' : 'r'
}

const todayLog = (p: Progress, now: Date) => {
  const d = dayString(now)
  return p.log.filter(e => dayString(new Date(e.at)) === d)
}

/** Миссия на сегодня под выбранное число минут. */
export function todayMission(p: Progress, now = new Date()): MissionItem[] {
  const budget = p.goal.minutes
  const items: MissionItem[] = []
  const today = todayLog(p, now)
  const lessonsToday = p.daily.day === dayString(now) ? p.daily.lessons : 0
  const vocabToday = p.daily.day === dayString(now) ? p.daily.vocab : 0
  let left = budget

  // 1. Ошибки, срок которых наступил
  const due = dueMistakes(p, now).length
  const reviewedToday = today.filter(e => e.src === 'review').length
  if (due > 0 || reviewedToday > 0) {
    const n = Math.min(Math.max(due, reviewedToday), 15)
    const m = Math.min(10, Math.max(5, Math.ceil(n * 0.7)))
    items.push({ kind: 'review', minutes: m, n, done: due === 0 })
    left -= m
  }

  // 2. Новая тема в слабом разделе
  const sec = weakestSection(p)
  const ci = currentUnit(p, UNITS[sec], sec)
  if (ci >= 0 && left >= 10) {
    items.push({ kind: 'lesson', minutes: 15, track: sec, unitIndex: ci, done: lessonsToday > 0 })
    left -= 15
  }

  // 3. Тренировка слабой темы
  const weak = weakestUnits(p, 4, 3)
  const w = weak.find(u => u.track === sec) ?? weak[0]
  const drilled = today.filter(e => e.src === 'practice').length
  if (w && left >= 10) {
    const m = left >= 25 ? 15 : 10
    items.push({ kind: 'drill', minutes: m, track: w.track, unitIndex: w.unitIndex, done: drilled >= 8 })
    left -= m
  }

  // 4. Слова: карточки словаря (интервальное повторение)
  const words = wordQueue(p, now).length
  if ((words > 0 || vocabToday > 0) && left >= 10) {
    items.push({ kind: 'vocab', minutes: 10, n: Math.min(words, 20), done: words === 0 || vocabToday >= 20 })
    left -= 10
  }

  // 5. При большом бюджете — короткий пробник по выходным или когда до экзамена меньше двух недель
  const days = daysUntil(p.satDate, now)
  const weekend = now.getDay() === 0 || now.getDay() === 6
  const mockToday = p.mocks.some(m => m.date === dayString(now))
  if (budget >= 60 && (weekend || (days !== null && days >= 0 && days <= 14))) {
    items.push({ kind: 'mock', minutes: 68, done: mockToday })
  }

  // Если для слабого раздела всё пройдено и слабых тем нет — тренировка другого раздела
  if (!items.some(i => i.kind === 'lesson' || i.kind === 'drill')) {
    const other: SatTrack = sec === 'm' ? 'r' : 'm'
    const oi = currentUnit(p, UNITS[other], other)
    if (oi >= 0) items.push({ kind: 'lesson', minutes: 15, track: other, unitIndex: oi, done: lessonsToday > 0 })
  }
  return items
}

/** Сколько баллов в неделю реально прибавить при таком времени (грубая оценка, выше 1400 рост медленнее). */
export function weeklyGain(minutes: number, current: number) {
  const base = (minutes / 30) * 12
  return current >= 1400 ? base * 0.5 : current >= 1200 ? base * 0.75 : base
}

export interface Road {
  current: number | null
  target: number
  gap: number
  days: number | null
  /** баллов в неделю, чтобы успеть к экзамену */
  needPerWeek: number | null
  /** баллов в неделю при выбранном времени */
  gainPerWeek: number
  /** успеваем ли к дате экзамена */
  onTrack: boolean | null
  /** сколько минут в день нужно, чтобы успеть (если не успеваем) */
  minutesNeeded: number | null
  /** примерно через сколько недель цель будет достигнута */
  weeks: number | null
}

export function road(p: Progress, now = new Date()): Road {
  const est = estimateScore(p)
  const current = est.ready ? est.total : null
  const target = p.goal.target
  const gap = current === null ? 0 : Math.max(0, target - current)
  const d = daysUntil(p.satDate, now)
  const days = d !== null && d > 0 ? d : null
  const gainPerWeek = weeklyGain(p.goal.minutes, current ?? 1000)
  const needPerWeek = days !== null && current !== null ? Math.ceil(gap / Math.max(1, days / 7)) : null
  const onTrack = needPerWeek === null ? null : gap === 0 || gainPerWeek >= needPerWeek
  let minutesNeeded: number | null = null
  if (onTrack === false && needPerWeek !== null) {
    const factor = weeklyGain(30, current ?? 1000) / 30
    minutesNeeded = Math.ceil(needPerWeek / factor / 5) * 5
  }
  const weeks = current === null ? null : gap === 0 ? 0 : Math.ceil(gap / gainPerWeek)
  return { current, target, gap, days, needPerWeek, gainPerWeek: Math.round(gainPerWeek), onTrack, minutesNeeded, weeks }
}
