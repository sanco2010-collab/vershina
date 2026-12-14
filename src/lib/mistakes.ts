import { BANK, findQuestion } from '../content'
import { dayString } from './dates'
import type { MistakeEntry, MistakeReason, Progress } from './types'

/**
 * Smart Mistake Bank: ошибка не исчезает после одного верного ответа.
 * Ученик повторяет похожее задание через 1, 3, 7, 14 и 30 дней; после пятого верного повтора
 * ошибка считается побеждённой. Новая ошибка начинает цикл заново.
 */
export const INTERVALS = [1, 3, 7, 14, 30]
export const REASONS: MistakeReason[] = ['rule', 'careless', 'english', 'time', 'calc', 'guess']

const addDays = (day: string, n: number) => {
  const [y, m, d] = day.split('-').map(Number)
  return dayString(new Date(y, m - 1, d + n))
}

/** Записать ответ в книгу ошибок. key — исходный вопрос (для повторов похожим заданием). */
export function bookAnswer(book: Record<string, MistakeEntry>, key: string, ok: boolean, now = new Date()): Record<string, MistakeEntry> {
  const today = dayString(now)
  const e = book[key]
  if (!ok) {
    return {
      ...book,
      [key]: { box: 0, due: addDays(today, INTERVALS[0]), wrong: (e?.wrong ?? 0) + 1, first: e?.first ?? today, last: today, reason: e?.reason, mastered: false },
    }
  }
  if (!e || e.mastered) return book
  // Верный ответ засчитывается как повтор, только если срок повтора наступил.
  if (today < e.due) return book
  const box = e.box + 1
  return {
    ...book,
    [key]: box >= INTERVALS.length ? { ...e, box, mastered: true, last: today } : { ...e, box, due: addDays(today, INTERVALS[box]), last: today },
  }
}

export const setReason = (p: Progress, key: string, reason: MistakeReason): Progress =>
  p.mistakeBook[key] ? { ...p, mistakeBook: { ...p.mistakeBook, [key]: { ...p.mistakeBook[key], reason } } } : p

/** Активные ошибки (ещё не побеждённые). */
export const activeMistakes = (p: Progress) => Object.keys(p.mistakeBook).filter(k => !p.mistakeBook[k].mastered && findQuestion(k))

/** Ошибки, которые пора повторить сегодня. */
export const dueMistakes = (p: Progress, now = new Date()) => {
  const today = dayString(now)
  return activeMistakes(p).filter(k => p.mistakeBook[k].due <= today)
}

/**
 * Похожее задание для повтора: другой вариант того же шаблона (те же действия, другие числа),
 * иначе другое задание той же темы, иначе сам вопрос.
 */
export function similarQuestion(qid: string, seed = 0): string {
  const b = findQuestion(qid)
  if (!b) return qid
  const tpl = qid.match(/^(.*-g\d+-)\d+$/)
  const pool = tpl
    ? BANK.filter(x => x.q.id !== qid && x.q.id.startsWith(tpl[1]))
    : BANK.filter(x => x.q.id !== qid && x.track === b.track && x.unitIndex === b.unitIndex)
  if (!pool.length) return qid
  return pool[Math.abs(seed) % pool.length].q.id
}

/** Доли причин ошибок (только где причина указана). */
export function reasonShares(p: Progress): { reason: MistakeReason; n: number; share: number }[] {
  const all = Object.values(p.mistakeBook).filter(e => e.reason)
  const total = all.length
  return REASONS.map(reason => {
    const n = all.filter(e => e.reason === reason).length
    return { reason, n, share: total ? Math.round((n / total) * 100) : 0 }
  })
    .filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n)
}

/** Перенести старый список ошибок (до версии 0.9) в книгу ошибок. */
export function migrateMistakes(old: string[], now = new Date()): Record<string, MistakeEntry> {
  const today = dayString(now)
  return Object.fromEntries(old.map(id => [id, { box: 0, due: today, wrong: 1, first: today, last: today, mastered: false } as MistakeEntry]))
}
