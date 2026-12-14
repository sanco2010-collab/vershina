import { UNITS, findQuestion } from '../content'
import { dayString } from './dates'
import { bookAnswer } from './mistakes'
import { freshRating, questionB, satSection, totalEstimate, updateRating, type ScoreEstimate } from './ability'
import type { AskedQuestion, DailyStats, MockResult, Progress, SatTrack, Track, Unit } from './types'

/** Сколько верных ответов нужно, чтобы пройти юнит: две трети (3 из 4, 4 из 6). */
export const passScore = (total: number) => Math.ceil((total * 2) / 3)

/** Звёзды: все верно — 3, одна ошибка — 2, иначе 1. */
export const starsFor = (correct: number, total: number) => (correct >= total ? 3 : correct >= total - 1 ? 2 : 1)

export const freshProgress = (): Progress => ({
  version: 1,
  placed: false,
  unlocked: { m: 1, r: 1, v: 1 },
  placedOut: [],
  stars: {},
  xp: 0,
  streak: 0,
  lastActiveDay: '',
  history: [],
  tab: 'm',
  avatar: 'a1',
  answered: 0,
  correctTotal: 0,
  mistakeBook: {},
  saved: [],
  daily: freshDaily(''),
  satDate: '',
  freezes: 0,
  activeDays: [],
  bestStreak: 0,
  ability: { m: freshRating(), r: freshRating() },
  log: [],
  mocks: [],
  goal: { target: 1400, minutes: 30 },
  words: {},
  badges: {},
  dayGoal: 20,
  dayXp: { day: '', xp: 0 },
  frozenDays: [],
  streakRewards: [],
  celebrate: null,
})

export const MAX_FREEZES = 2
export const FREEZE_PRICE = 50

export const freshDaily = (day: string): DailyStats => ({ day, answered: 0, correct: 0, lessons: 0, vocab: 0 })

/** Сегодняшние счётчики: если день сменился — с нуля. */
export const todayStats = (p: Progress, now = new Date()): DailyStats => {
  const d = dayString(now)
  return p.daily?.day === d ? p.daily : freshDaily(d)
}

/**
 * Записать один ответ: общие счётчики, счётчики дня, «Мои ошибки».
 * Ошибочный вопрос попадает в ошибки, верно решённый — убирается оттуда.
 */
export interface AnswerMeta {
  /** секунд на вопрос */
  sec?: number
  /** откуда ответ: lesson / placement / check / practice / review / mock */
  src?: string
  /** это повтор ошибки: id исходного вопроса */
  reviewOf?: string
}

export function recordAnswer(p: Progress, qid: string, track: Track, ok: boolean, now = new Date(), meta: AnswerMeta = {}): Progress {
  const d = todayStats(p, now)
  const mistakeBook = bookAnswer(p.mistakeBook, meta.reviewOf ?? qid, ok, now)
  const b = findQuestion(qid)
  const sec = satSection(track)
  const ability = b ? { ...p.ability, [sec]: updateRating(p.ability[sec], questionB(UNITS[b.track][b.unitIndex], b.q.diff), ok) } : p.ability
  const entry = { q: qid, ok, at: now.getTime(), ...(meta.sec !== undefined ? { sec: Math.round(meta.sec) } : {}), ...(meta.src ? { src: meta.src } : {}) }
  return {
    ...p,
    answered: p.answered + 1,
    correctTotal: p.correctTotal + (ok ? 1 : 0),
    mistakeBook,
    ability,
    log: [...p.log, entry].slice(-3000),
    daily: { ...d, answered: d.answered + 1, correct: d.correct + (ok ? 1 : 0), vocab: d.vocab + (track === 'v' ? 1 : 0) },
  }
}

/** Отметить пройденный урок в счётчиках дня. */
export function recordLessonDone(p: Progress, now = new Date()): Progress {
  const d = todayStats(p, now)
  return { ...p, daily: { ...d, lessons: d.lessons + 1 } }
}

export const toggleSaved = (p: Progress, qid: string): Progress => ({
  ...p,
  saved: p.saved.includes(qid) ? p.saved.filter(id => id !== qid) : [...p.saved, qid],
})

export interface DailyTask {
  id: 'answer' | 'correct' | 'lesson' | 'vocab'
  have: number
  need: number
  xp: number
}

/** Ежедневные задания: считаются по счётчикам дня, на следующий день начинаются заново. */
export function dailyTasks(p: Progress, now = new Date()): DailyTask[] {
  const d = todayStats(p, now)
  return [
    { id: 'answer', have: d.answered, need: 10, xp: 20 },
    { id: 'correct', have: d.correct, need: 7, xp: 30 },
    { id: 'lesson', have: d.lessons, need: 1, xp: 25 },
    { id: 'vocab', have: d.vocab, need: 5, xp: 15 },
  ].map(t => ({ ...t, have: Math.min(t.have, t.need) })) as DailyTask[]
}

/** Сколько дней до даты (YYYY-MM-DD); отрицательное — дата прошла; null — даты нет. */
export function daysUntil(date: string, now = new Date()): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!m) return null
  const target = Date.UTC(+m[1], +m[2] - 1, +m[3])
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((target - today) / 86400000)
}

/** Сколько тем в неделю нужно проходить, чтобы успеть всё до экзамена. */
export function weeklyPace(topicsLeft: number, days: number | null): number | null {
  if (days === null || days <= 0) return null
  return Math.max(1, Math.ceil(topicsLeft / Math.max(1, days / 7)))
}

export { dayString }

/** Юнит пройден уроком или засчитан тестом уровня. */
export const isUnitDone = (p: Progress, id: string) => id in p.stars || p.placedOut.includes(id)

/** Номера этапов раздела по порядку. */
export const stagesOf = (units: Unit[]) => [...new Set(units.map(u => u.stage))].sort((a, b) => a - b)

/**
 * Открыт ли этап (замок перед ним снят): все готовые юниты предыдущих этапов пройдены
 * или засчитаны. У этапа, где пока только юниты «скоро», замок не открывается.
 */
export function isStageOpen(p: Progress, units: Unit[], stage: number): boolean {
  const here = units.filter(u => u.stage === stage)
  if (!here.some(u => !u.comingSoon)) return false
  return units.filter(u => u.stage < stage && !u.comingSoon).every(u => isUnitDone(p, u.id))
}

export function isUnitOpen(p: Progress, units: Unit[], t: Track, i: number): boolean {
  const u = units[i]
  if (!u || u.comingSoon) return false
  if (u.stage > units[0].stage && !isStageOpen(p, units, u.stage)) return false
  return i === 0 || i < p.unlocked[t] || isUnitDone(p, units[i - 1].id)
}

/** Индекс первого открытого и ещё не пройденного юнита, или -1. */
export function currentUnit(p: Progress, units: Unit[], t: Track): number {
  for (let i = 0; i < units.length; i++) {
    if (units[i].comingSoon) return -1
    if (isUnitOpen(p, units, t, i) && !isUnitDone(p, units[i].id)) return i
  }
  return -1
}

/** Сколько полных дней между двумя датами YYYY-MM-DD (b − a). */
const dayDiff = (a: string, b: string) => {
  const t = (d: string) => {
    const [y, m, dd] = d.split('-').map(Number)
    return Date.UTC(y, m - 1, dd)
  }
  return Math.round((t(b) - t(a)) / 86400000)
}

/**
 * Ударный режим. Занимался сегодня — серия +1 (один раз в день).
 * Пропустил дни — каждая заморозка спасает один пропущенный день; если заморозок не хватает — серия с 1.
 */
export function touchStreak(p: Progress, now = new Date()): Progress {
  const today = dayString(now)
  if (p.lastActiveDay === today) return p
  const missed = p.lastActiveDay ? dayDiff(p.lastActiveDay, today) - 1 : Infinity
  const freezes = p.freezes ?? 0
  let streak = 1
  let left = freezes
  if (missed === 0) streak = p.streak + 1
  else if (missed > 0 && missed <= freezes) {
    streak = p.streak + 1
    left = freezes - missed
  }
  const activeDays = [...(p.activeDays ?? []).filter(d => d !== today), today].slice(-400)
  const saved: string[] = []
  if (missed > 0 && missed <= freezes) for (let k = 1; k <= missed; k++) saved.push(addDays(p.lastActiveDay, k))
  const frozenDays = saved.length ? [...(p.frozenDays ?? []), ...saved].slice(-120) : p.frozenDays ?? []
  return { ...p, streak, freezes: left, lastActiveDay: today, activeDays, frozenDays, bestStreak: Math.max(p.bestStreak ?? 0, streak) }
}

function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return dayString(new Date(y, m - 1, d + n))
}

/** Цели XP на день и награды за серию (идея из версии сокомандника). */
export const DAY_GOALS = [10, 20, 30, 50] as const
export const STREAK_REWARDS: [number, number][] = [
  [3, 10],
  [7, 25],
  [14, 50],
  [30, 100],
  [50, 150],
  [100, 300],
]

/** XP, набранные сегодня. */
export const todayXp = (p: Progress, now = new Date()) => (p.dayXp?.day === dayString(now) ? p.dayXp.xp : 0)

/**
 * Считает XP за день; когда набрана цель дня — серия +1 (один раз в день),
 * за 3/7/14/30/50/100 дней подряд — бонус XP и праздник.
 * Вызывается на каждое изменение прогресса (prev → next).
 */
export function applyDayGoal(prev: Progress, next: Progress, now = new Date()): Progress {
  const today = dayString(now)
  const delta = Math.max(0, (next.xp || 0) - (prev.xp || 0))
  const had = next.dayXp?.day === today ? next.dayXp.xp : 0
  let q: Progress = delta ? { ...next, dayXp: { day: today, xp: had + delta } } : next
  const goal = q.dayGoal || 20
  if (todayXp(q, now) < goal || q.lastActiveDay === today) return q
  const from = liveStreak(q, now)
  q = touchStreak(q, now)
  let bonus = 0
  let mile: number | null = null
  const got = [...(q.streakRewards ?? [])]
  for (const [m, b] of STREAK_REWARDS)
    if (q.streak >= m && !got.includes(m)) {
      got.push(m)
      bonus += b
      mile = m
    }
  return { ...q, xp: q.xp + bonus, streakRewards: got, celebrate: { from, n: q.streak, mile, bonus } }
}

/**
 * Серия, которую видит ученик сейчас: если пропущено больше дней, чем есть заморозок, — 0.
 * Вчерашняя серия ещё жива сегодня (можно успеть позаниматься).
 */
export function liveStreak(p: Progress, now = new Date()): number {
  if (!p.lastActiveDay) return 0
  const missed = dayDiff(p.lastActiveDay, dayString(now)) - 1
  return missed <= (p.freezes ?? 0) ? p.streak : 0
}

/** Занимался ли ученик сегодня (огонь горит). */
export const activeToday = (p: Progress, now = new Date()) => p.lastActiveDay === dayString(now)

/** Купить заморозку за XP. */
export function buyFreeze(p: Progress): Progress {
  if (p.freezes >= MAX_FREEZES || p.xp < FREEZE_PRICE) return p
  return { ...p, freezes: p.freezes + 1, xp: p.xp - FREEZE_PRICE }
}

/** Последние 7 дней (от старого к сегодняшнему): занимался ли в этот день. */
export function lastWeek(p: Progress, now = new Date()): { day: string; active: boolean; weekday: number }[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (6 - i))
    const s = dayString(d)
    return { day: s, active: (p.activeDays ?? []).includes(s), weekday: d.getDay() }
  })
}

/** Итог урока: при достаточном числе верных юнит пройден, следующий открыт. */
export function completeLesson(p: Progress, t: Track, unitIndex: number, unitId: string, correct: number, total: number): Progress {
  if (correct < passScore(total)) return p
  return {
    ...p,
    stars: { ...p.stars, [unitId]: Math.max(p.stars[unitId] ?? 0, starsFor(correct, total)) },
    unlocked: { ...p.unlocked, [t]: Math.max(p.unlocked[t], unitIndex + 2) },
    xp: p.xp + 20,
  }
}

/**
 * Применить тест уровня: known[t] — сколько первых тем раздела ученик уже знает.
 * Эти темы засчитываются, следующая открывается.
 */
export function applyPlacement(p: Progress, known: Record<SatTrack, number>, units: Record<SatTrack, Unit[]>): Progress {
  const unlocked = { ...p.unlocked }
  const placedOut = new Set(p.placedOut)
  for (const t of ['m', 'r'] as SatTrack[]) {
    const ready = units[t].filter(u => !u.comingSoon)
    const k = Math.max(0, Math.min(known[t] ?? 0, ready.length))
    unlocked[t] = Math.max(unlocked[t], Math.min(k + 1, ready.length))
    ready.slice(0, k).forEach(u => placedOut.add(u.id))
  }
  return { ...p, placed: true, unlocked, placedOut: [...placedOut] }
}

/**
 * Примерный балл SAT: по всем ответам ученика с учётом сложности вопросов (см. ability.ts).
 * Показывается с диапазоном; пока ответов мало, ready = false.
 */
export function estimateScore(p: Progress): ScoreEstimate {
  return totalEstimate(p.ability)
}

/**
 * Итог проверки уровня: юниты, где все вопросы проверки решены верно, засчитываются.
 * byUnit[t][i] — ответы по юниту i раздела t (пусто, если раздел не проверялся).
 * Возвращает новый прогресс и id засчитанных юнитов.
 */
export function applyCheck(
  p: Progress,
  byUnit: Partial<Record<SatTrack, boolean[][]>>,
  units: Record<SatTrack, Unit[]>,
): { progress: Progress; credited: string[] } {
  const placedOut = new Set(p.placedOut)
  const credited: string[] = []
  for (const t of ['m', 'r'] as SatTrack[]) {
    byUnit[t]?.forEach((answers, i) => {
      const u = units[t][i]
      if (u && answers.length && answers.every(Boolean) && !isUnitDone(p, u.id)) {
        placedOut.add(u.id)
        credited.push(u.id)
      }
    })
  }
  return { progress: { ...p, placed: true, placedOut: [...placedOut] }, credited }
}

/** Записать пробник: все ответы идут в общий журнал (балл, ошибки, аналитика), результат — в историю пробников. */
export function recordMock(
  p: Progress,
  answers: { q: AskedQuestion; ok: boolean; sec: number }[],
  result: MockResult,
  now = new Date(),
): Progress {
  let n = p
  for (const a of answers) n = recordAnswer(n, a.q.id, a.q.track, a.ok, now, { sec: a.sec, src: 'mock' })
  return { ...n, xp: n.xp + answers.filter(a => a.ok).length * 5, mocks: [...n.mocks, result].slice(-50) }
}
