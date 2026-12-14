import { ALL_TRACKS, readyUnits } from '../content'
import { dayString } from './dates'
import { isUnitDone } from './progress'
import { KNOWN_BOX } from './vocab'
import type { Progress } from './types'

/**
 * Достижения: условие считается по прогрессу; have/need — для полоски «сколько осталось».
 * Открытые достижения хранятся в progress.badges (id → дата), чтобы показать тост один раз.
 */

export type BadgeGroup = 'practice' | 'streak' | 'topics' | 'exam' | 'words' | 'mistakes'

export interface Badge {
  id: string
  group: BadgeGroup
  /** 1 — бронза, 2 — серебро, 3 — золото */
  tier: 1 | 2 | 3
  /** для подписи: число в названии */
  n: number
  value: (p: Progress) => number
}

const lessonsDone = (p: Progress) => Object.keys(p.stars).length
const perfect = (p: Progress) => Object.values(p.stars).filter(s => s >= 3).length
const allUnits = () => ALL_TRACKS.flatMap(t => readyUnits(t))
const topicsDone = (p: Progress) => allUnits().filter(u => isUnitDone(p, u.id)).length
const bestMock = (p: Progress) => p.mocks.reduce((b, m) => Math.max(b, m.total ?? 0), 0)
const wordsKnown = (p: Progress) => Object.values(p.words).filter(w => w.box >= KNOWN_BOX).length
const defeated = (p: Progress) => Object.values(p.mistakeBook).filter(e => e.mastered).length

export const BADGES: Badge[] = [
  { id: 'answers10', group: 'practice', tier: 1, n: 10, value: p => p.answered },
  { id: 'answers100', group: 'practice', tier: 2, n: 100, value: p => p.answered },
  { id: 'answers1000', group: 'practice', tier: 3, n: 1000, value: p => p.answered },
  { id: 'streak3', group: 'streak', tier: 1, n: 3, value: p => p.bestStreak },
  { id: 'streak7', group: 'streak', tier: 2, n: 7, value: p => p.bestStreak },
  { id: 'streak30', group: 'streak', tier: 3, n: 30, value: p => p.bestStreak },
  { id: 'lesson1', group: 'topics', tier: 1, n: 1, value: lessonsDone },
  { id: 'perfect10', group: 'topics', tier: 2, n: 10, value: perfect },
  { id: 'topicsAll', group: 'topics', tier: 3, n: 0, value: topicsDone },
  { id: 'mock1', group: 'exam', tier: 1, n: 1, value: p => p.mocks.length },
  { id: 'mock1200', group: 'exam', tier: 2, n: 1200, value: bestMock },
  { id: 'mock1400', group: 'exam', tier: 3, n: 1400, value: bestMock },
  { id: 'words10', group: 'words', tier: 1, n: 10, value: wordsKnown },
  { id: 'words50', group: 'words', tier: 2, n: 50, value: wordsKnown },
  { id: 'wordsAll', group: 'words', tier: 3, n: 0, value: wordsKnown },
  { id: 'defeat1', group: 'mistakes', tier: 1, n: 1, value: defeated },
  { id: 'defeat10', group: 'mistakes', tier: 2, n: 10, value: defeated },
  { id: 'defeat50', group: 'mistakes', tier: 3, n: 50, value: defeated },
]

/** Цель достижения (для «всех тем» и «всех слов» — текущее общее число). */
export function badgeNeed(b: Badge): number {
  if (b.id === 'topicsAll') return allUnits().length
  if (b.id === 'wordsAll') return 96
  return b.n
}

export const badgeProgress = (b: Badge, p: Progress) => ({ have: Math.min(b.value(p), badgeNeed(b)), need: badgeNeed(b) })
export const isEarned = (b: Badge, p: Progress) => b.value(p) >= badgeNeed(b)

/** Новые достижения, которых ещё нет в progress.badges. */
export const newBadges = (p: Progress) => BADGES.filter(b => !p.badges[b.id] && isEarned(b, p))

export function grantBadges(p: Progress, now = new Date()): { progress: Progress; earned: Badge[] } {
  const earned = newBadges(p)
  if (!earned.length) return { progress: p, earned }
  const day = dayString(now)
  return {
    progress: { ...p, badges: { ...p.badges, ...Object.fromEntries(earned.map(b => [b.id, day])) }, xp: p.xp + earned.reduce((s, b) => s + b.tier * 25, 0) },
    earned,
  }
}
