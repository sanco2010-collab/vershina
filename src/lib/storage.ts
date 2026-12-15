import { validAvatar } from './avatar'
import { freshRating } from './ability'
import { migrateMistakes } from './mistakes'
import type { MistakeEntry, Progress, Rating, WordState } from './types'
import { freshProgress } from './progress'
import { progressKey } from './accounts'

const rating = (v: unknown): Rating => {
  const o = v as Partial<Rating> | undefined
  return o && Number.isFinite(o.theta) && Number.isFinite(o.info) && Number.isFinite(o.n)
    ? { theta: o.theta!, info: o.info!, n: o.n! }
    : freshRating()
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : [])

/** Прогресс конкретного аккаунта. */
export function loadProgress(accountId: string): Progress {
  try {
    const raw = localStorage.getItem(progressKey(accountId))
    if (!raw) return freshProgress()
    return sanitizeProgress(JSON.parse(raw))
  } catch {
    return freshProgress()
  }
}

/** Проверяет и чинит прогресс из любого источника (хранилище, файл резервной копии). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function sanitizeProgress(o: any): Progress {
  try {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return freshProgress()
    const base = freshProgress()
    const n = (v: unknown) => Math.max(1, Number(v) || 1)
    return {
      ...base,
      ...o,
      unlocked: { m: n(o?.unlocked?.m), r: n(o?.unlocked?.r), v: n(o?.unlocked?.v) },
      placedOut: Array.isArray(o?.placedOut) ? o.placedOut : [],
      stars: o?.stars && typeof o.stars === 'object' ? o.stars : {},
      history: Array.isArray(o?.history) ? o.history : [],
      tab: ['m', 'r', 'v'].includes(o?.tab) ? o.tab : 'm',
      avatar: validAvatar(o?.avatar) ? o.avatar : base.avatar,
      answered: Number(o?.answered) || 0,
      correctTotal: Number(o?.correctTotal) || 0,
      mistakeBook:
        o?.mistakeBook && typeof o.mistakeBook === 'object'
          ? Object.fromEntries(Object.entries(o.mistakeBook as Record<string, MistakeEntry>).filter(([, e]) => e && typeof e.due === 'string'))
          : migrateMistakes(strings(o?.mistakes)),
      saved: strings(o?.saved),
      daily: o?.daily && typeof o.daily.day === 'string' ? { ...base.daily, ...o.daily } : base.daily,
      satDate: typeof o?.satDate === 'string' ? o.satDate : '',
      freezes: Math.min(2, Math.max(0, Number(o?.freezes) || 0)),
      activeDays: strings(o?.activeDays),
      ability: { m: rating(o?.ability?.m), r: rating(o?.ability?.r) },
      log: Array.isArray(o?.log) ? o.log.filter((e: unknown) => e && typeof (e as { q?: unknown }).q === 'string').slice(-3000) : [],
      mocks: Array.isArray(o?.mocks) ? o.mocks.filter((m: unknown) => m && typeof (m as { date?: unknown }).date === 'string').slice(-50) : [],
      goal: {
        target: Math.min(1600, Math.max(400, Math.round((Number(o?.goal?.target) || 1400) / 10) * 10)),
        minutes: Math.min(180, Math.max(10, Number(o?.goal?.minutes) || 30)),
      },
      words:
        o?.words && typeof o.words === 'object'
          ? Object.fromEntries(Object.entries(o.words as Record<string, WordState>).filter(([, w]) => w && typeof w.due === 'string' && typeof w.box === 'number'))
          : {},
      badges:
        o?.badges && typeof o.badges === 'object'
          ? Object.fromEntries(Object.entries(o.badges as Record<string, unknown>).filter(([, d]) => typeof d === 'string')) as Record<string, string>
          : {},
      bestStreak: Math.max(Number(o?.bestStreak) || 0, Number(o?.streak) || 0),
      dayGoal: [10, 20, 30, 50].includes(Number(o?.dayGoal)) ? Number(o.dayGoal) : 20,
      dayXp: o?.dayXp && typeof o.dayXp.day === 'string' ? { day: o.dayXp.day, xp: Math.max(0, Number(o.dayXp.xp) || 0) } : base.dayXp,
      frozenDays: strings(o?.frozenDays).slice(-120),
      streakRewards: Array.isArray(o?.streakRewards) ? o.streakRewards.filter((x: unknown) => typeof x === 'number') : [],
      celebrate: null,
    }
  } catch {
    return freshProgress()
  }
}

export function saveProgress(accountId: string, p: Progress) {
  try {
    localStorage.setItem(progressKey(accountId), JSON.stringify(p))
  } catch {
    /* хранилище недоступно — работаем без сохранения */
  }
}

/** Резервная копия прогресса: файл, который можно перенести на другой компьютер (Windows ↔ Mac). */
export interface Backup {
  app: 'vershina'
  v: 1
  exportedAt: string
  name: string
  progress: Progress
}

export function makeBackup(name: string, p: Progress, now = new Date()): Backup {
  return { app: 'vershina', v: 1, exportedAt: now.toISOString(), name, progress: { ...p, celebrate: null } }
}

/** Читает файл копии. Возвращает прогресс или null, если это не наш файл. */
export function readBackup(text: string): { name: string; exportedAt: string; progress: Progress } | null {
  try {
    const o = JSON.parse(text)
    if (!o || o.app !== 'vershina' || o.v !== 1 || !o.progress || typeof o.progress !== 'object') return null
    return { name: typeof o.name === 'string' ? o.name : '', exportedAt: typeof o.exportedAt === 'string' ? o.exportedAt : '', progress: sanitizeProgress(o.progress) }
  } catch {
    return null
  }
}
